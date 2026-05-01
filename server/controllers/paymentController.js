const crypto = require('crypto');
const Transaction = require('../models/Transaction');
const Vehicle = require('../models/Vehicle');
const Razorpay = require('razorpay');

// Initialize Razorpay (will be null if keys not set)
let razorpayInstance = null;
try {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
  }
} catch (err) {
  console.error('[AutoTrust] Razorpay init error:', err.message);
}

/**
 * @desc    Create a payment order
 * @route   POST /api/payment/create-order
 * @access  Private
 */
const createOrder = async (req, res, next) => {
  try {
    const { amount, type, vehicleId, description } = req.body;

    if (!amount || !type) {
      return res.status(400).json({ success: false, message: 'Amount and type are required' });
    }

    // Create Razorpay order
    let razorpayOrder = null;
    if (razorpayInstance) {
      razorpayOrder = await razorpayInstance.orders.create({
        amount: Math.round(amount * 100), // Convert to paise
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
      });
    }

    // Create transaction
    const transaction = await Transaction.create({
      userId: req.user.id,
      vehicleId,
      amount,
      type,
      description: description || `Payment for ${type}`,
      razorpayOrderId: razorpayOrder?.id || `mock_order_${Date.now()}`,
      status: 'pending'
    });

    console.log(`[AutoTrust] Payment order created: ${type} - ₹${amount}`);

    res.status(201).json({
      success: true,
      data: {
        orderId: razorpayOrder?.id || transaction.razorpayOrderId,
        transactionId: transaction._id,
        amount,
        currency: 'INR',
        key: process.env.RAZORPAY_KEY_ID
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify payment after Razorpay callback
 * @route   POST /api/payment/verify
 * @access  Private
 */
const verifyPayment = async (req, res, next) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, transactionId } = req.body;

    // Verify signature
    if (razorpayInstance && process.env.RAZORPAY_KEY_SECRET) {
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (expectedSignature !== razorpaySignature) {
        await Transaction.findByIdAndUpdate(transactionId, { status: 'failed' });
        return res.status(400).json({ success: false, message: 'Payment verification failed' });
      }
    }

    // Update transaction
    const transaction = await Transaction.findByIdAndUpdate(transactionId, {
      razorpayPaymentId,
      razorpaySignature,
      status: 'success'
    }, { new: true });

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    // Handle post-payment actions based on type
    switch (transaction.type) {
      case 'listing_fee':
        // Vehicle now awaits admin approval (status stays 'pending')
        break;

      case 'inspection_fee':
        // Inspection request creation is handled separately
        break;

      case 'featured_upgrade':
        if (transaction.vehicleId) {
          await Vehicle.findByIdAndUpdate(transaction.vehicleId, {
            isFeatured: true,
            featuredUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
          });
        }
        break;
    }

    console.log(`[AutoTrust] Payment verified: ${transaction.type} - ₹${transaction.amount}`);

    res.json({ success: true, message: 'Payment verified successfully', data: transaction });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, verifyPayment };
