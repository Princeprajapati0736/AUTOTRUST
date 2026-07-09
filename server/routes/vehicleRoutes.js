const express = require('express');
const router = express.Router();
const {
  createVehicle, getAllVehicles, getNearbyVehicles,
  getVehicleById, getMyListings, updateVehicle,
  deleteVehicle, toggleWishlist, bookTestDrive, estimatePrice,
  saveConfiguration
} = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { upload } = require('../config/cloudinary');

/**
 * Vehicle routes for CRUD, search, filters, wishlist, test drives
 */
router.post('/', protect, authorize('seller'), upload.array('images', 10), createVehicle);
router.post('/save-config', protect, saveConfiguration);
router.get('/', getAllVehicles);
router.get('/nearby', getNearbyVehicles);
router.get('/my-listings', protect, authorize('seller'), getMyListings);
router.post('/estimate-price', protect, estimatePrice);
router.get('/:id', getVehicleById);
router.put('/:id', protect, authorize('seller', 'admin'), upload.array('images', 10), updateVehicle);
router.delete('/:id', protect, authorize('seller', 'admin'), deleteVehicle);
router.post('/:id/wishlist', protect, authorize('buyer'), toggleWishlist);
router.post('/:id/test-drive', protect, authorize('buyer'), bookTestDrive);

module.exports = router;
