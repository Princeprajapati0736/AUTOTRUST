const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Transaction = require('../models/Transaction');
const InspectionReport = require('../models/InspectionReport');
const { sendNotification } = require('../utils/sendNotification');

/**
 * @desc    Get all users with filters and pagination
 * @route   GET /api/admin/users
 * @access  Private (admin)
 */
const getAllUsers = async (req, res, next) => {
  try {
    const { role, isBlocked, isVerified, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (role) filter.role = role;
    if (isBlocked !== undefined) filter.isBlocked = isBlocked === 'true';
    if (isVerified !== undefined) filter.isVerified = isVerified === 'true';
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      User.countDocuments(filter)
    ]);

    res.json({
      success: true,
      count: users.length,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      total,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Block/unblock a user
 * @route   PUT /api/admin/users/:id/block
 * @access  Private (admin)
 */
const blockUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    console.log(`[AutoTrust] User ${user.email} ${user.isBlocked ? 'blocked' : 'unblocked'}`);

    res.json({
      success: true,
      message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Approve an inspector
 * @route   PUT /api/admin/users/:id/approve-inspector
 * @access  Private (admin)
 */
const approveInspector = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (user.role !== 'inspector') {
      return res.status(400).json({ success: false, message: 'User is not an inspector' });
    }

    user.isVerified = true;
    await user.save();

    await sendNotification({
      userId: user._id,
      type: 'listing_approved',
      title: 'Inspector Approved',
      message: 'You have been approved as an inspector. You can now accept inspection requests.',
      link: '/inspector/dashboard'
    });

    res.json({ success: true, message: 'Inspector approved', data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all vehicle listings (any status)
 * @route   GET /api/admin/listings
 * @access  Private (admin)
 */
const getAllListings = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { brand: new RegExp(search, 'i') },
        { model: new RegExp(search, 'i') }
      ];
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const [vehicles, total] = await Promise.all([
      Vehicle.find(filter)
        .populate('sellerId', 'name email phone')
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Vehicle.countDocuments(filter)
    ]);

    res.json({
      success: true,
      count: vehicles.length,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      total,
      data: vehicles
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Approve a vehicle listing
 * @route   PUT /api/admin/listings/:id/approve
 * @access  Private (admin)
 */
const approveListing = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    await sendNotification({
      userId: vehicle.sellerId,
      type: 'listing_approved',
      title: 'Listing Approved!',
      message: `Your listing "${vehicle.title}" has been approved and is now live.`,
      link: `/vehicles/${vehicle._id}`
    });

    console.log(`[AutoTrust] Listing approved: ${vehicle.title}`);

    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reject a vehicle listing
 * @route   PUT /api/admin/listings/:id/reject
 * @access  Private (admin)
 */
const rejectListing = async (req, res, next) => {
  try {
    const { reason } = req.body;

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    await sendNotification({
      userId: vehicle.sellerId,
      type: 'listing_rejected',
      title: 'Listing Rejected',
      message: `Your listing "${vehicle.title}" was rejected. Reason: ${reason || 'Does not meet guidelines'}`,
      link: `/seller/dashboard`
    });

    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get platform analytics
 * @route   GET /api/admin/analytics
 * @access  Private (admin)
 */
const getAnalytics = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalListings,
      totalInspections,
      usersByRole,
      listingsByStatus,
      revenueResult,
      revenueByMonth,
      recentTransactions
    ] = await Promise.all([
      User.countDocuments(),
      Vehicle.countDocuments(),
      InspectionReport.countDocuments(),
      User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]),
      Vehicle.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Transaction.aggregate([
        { $match: { status: 'success' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      Transaction.aggregate([
        { $match: { status: 'success' } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' }
            },
            revenue: { $sum: '$amount' },
            count: { $sum: 1 }
          }
        },
        { $sort: { '_id.year': -1, '_id.month': -1 } },
        { $limit: 6 }
      ]),
      Transaction.find()
        .populate('userId', 'name email')
        .populate('vehicleId', 'title')
        .sort({ createdAt: -1 })
        .limit(10)
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalListings,
        totalInspections,
        totalRevenue: revenueResult[0]?.total || 0,
        usersByRole: usersByRole.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        listingsByStatus: listingsByStatus.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        revenueByMonth: revenueByMonth.reverse(),
        recentTransactions
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all transactions with pagination
 * @route   GET /api/admin/transactions
 * @access  Private (admin)
 */
const getAllTransactions = async (req, res, next) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.type = type;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const [transactions, total] = await Promise.all([
      Transaction.find(filter)
        .populate('userId', 'name email')
        .populate('vehicleId', 'title')
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Transaction.countDocuments(filter)
    ]);

    res.json({
      success: true,
      count: transactions.length,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      total,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers, blockUser, approveInspector,
  getAllListings, approveListing, rejectListing,
  getAnalytics, getAllTransactions
};
