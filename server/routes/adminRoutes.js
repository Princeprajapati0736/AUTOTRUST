const express = require('express');
const router = express.Router();
const {
  getAllUsers, blockUser, approveInspector,
  getAllListings, approveListing, rejectListing,
  getAnalytics, getAllTransactions
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

/**
 * Admin routes — all require admin role
 */
router.get('/users', protect, authorize('admin'), getAllUsers);
router.put('/users/:id/block', protect, authorize('admin'), blockUser);
router.put('/users/:id/approve-inspector', protect, authorize('admin'), approveInspector);
router.get('/listings', protect, authorize('admin'), getAllListings);
router.put('/listings/:id/approve', protect, authorize('admin'), approveListing);
router.put('/listings/:id/reject', protect, authorize('admin'), rejectListing);
router.get('/analytics', protect, authorize('admin'), getAnalytics);
router.get('/transactions', protect, authorize('admin'), getAllTransactions);

module.exports = router;
