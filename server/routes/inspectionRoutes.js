const express = require('express');
const router = express.Router();
const {
  requestInspection, getPendingRequests, acceptRequest,
  rejectRequest, submitReport, getReport
} = require('../controllers/inspectionController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { upload } = require('../config/cloudinary');

/**
 * Inspection routes for request workflow and report management
 */
router.post('/request/:vehicleId', protect, authorize('seller'), requestInspection);
router.get('/pending', protect, authorize('inspector'), getPendingRequests);
router.put('/accept/:requestId', protect, authorize('inspector'), acceptRequest);
router.put('/reject/:requestId', protect, authorize('inspector'), rejectRequest);
router.post('/report/:vehicleId', protect, authorize('inspector'), upload.array('images', 10), submitReport);
router.get('/report/:vehicleId', protect, getReport);

module.exports = router;
