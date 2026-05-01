const express = require('express');
const router = express.Router();
const { getNotifications, markNotificationsRead, getWishlist } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

/**
 * User routes for notifications and wishlist
 */
router.get('/notifications', protect, getNotifications);
router.put('/notifications/read', protect, markNotificationsRead);
router.get('/wishlist', protect, getWishlist);

module.exports = router;
