const Notification = require('../models/Notification');

/**
 * @desc    Get notifications for current user
 * @route   GET /api/users/notifications
 * @access  Private
 */
const getNotifications = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const notifications = await Notification.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const unreadCount = await Notification.countDocuments({
      userId: req.user.id,
      isRead: false
    });

    res.json({ success: true, data: notifications, unreadCount });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Mark notifications as read
 * @route   PUT /api/users/notifications/read
 * @access  Private
 */
const markNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { userId: req.user.id, isRead: false },
      { isRead: true }
    );
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's wishlist
 * @route   GET /api/users/wishlist
 * @access  Private
 */
const getWishlist = async (req, res, next) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.id).populate({
      path: 'wishlist',
      populate: { path: 'sellerId', select: 'name avatar' }
    });

    res.json({ success: true, data: user.wishlist });
  } catch (error) {
    next(error);
  }
};

module.exports = { getNotifications, markNotificationsRead, getWishlist };
