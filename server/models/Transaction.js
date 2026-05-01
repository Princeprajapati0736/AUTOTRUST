const mongoose = require('mongoose');

/**
 * Transaction schema — tracks all payments made through the platform
 * including listing fees, inspection fees, and featured upgrades.
 */
const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle'
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  type: {
    type: String,
    enum: ['listing_fee', 'inspection_fee', 'featured_upgrade', 'commission'],
    required: true
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  status: {
    type: String,
    enum: ['pending', 'success', 'failed', 'refunded'],
    default: 'pending'
  },
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
