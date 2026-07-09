const Vehicle = require('../models/Vehicle');
const User = require('../models/User');
const SavedConfig = require('../models/SavedConfig');
const priceEstimator = require('../utils/priceEstimator');
const { sendNotification } = require('../utils/sendNotification');
const { cloudinary } = require('../config/cloudinary');

/**
 * @desc    Save a vehicle configuration
 * @route   POST /api/vehicles/save-config
 * @access  Private
 */
const saveConfiguration = async (req, res, next) => {
  try {
    const { name, config } = req.body;
    
    const savedConfig = await SavedConfig.create({
      user: req.user.id,
      name: name || 'My Dream Configuration',
      config
    });

    console.log(`[AutoTrust] Configuration saved for ${req.user.name}: ${name}`);

    res.status(201).json({ success: true, data: savedConfig });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new vehicle listing
 * @route   POST /api/vehicles
 * @access  Private (seller)
 */
const createVehicle = async (req, res, next) => {
  try {
    const {
      title, description, brand, model, year, price,
      km_driven, fuel_type, transmission, color, owners,
      city, state, lat, lng, address
    } = req.body;

    const images = req.files ? req.files.map(f => f.path.replace(/\\/g, '/')) : [];

    const vehicle = await Vehicle.create({
      sellerId: req.user.id,
      title,
      description,
      brand,
      model,
      year: parseInt(year),
      price: parseFloat(price),
      km_driven: parseInt(km_driven) || 0,
      fuel_type,
      transmission,
      color,
      owners: parseInt(owners) || 1,
      images,
      location: {
        type: 'Point',
        coordinates: [parseFloat(lng) || 0, parseFloat(lat) || 0],
        city,
        state,
        address
      },
      status: 'pending'
    });

    console.log(`[AutoTrust] Vehicle created: ${title} by ${req.user.name}`);

    res.status(201).json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all approved vehicles with filters, search, sorting, pagination
 * @route   GET /api/vehicles
 * @access  Public
 */
const getAllVehicles = async (req, res, next) => {
  try {
    const {
      brand, model, fuel_type, transmission, year,
      minPrice, maxPrice, minYear, maxYear,
      city, isInspected, isFeatured,
      search, sortBy,
      page = 1, limit = 12
    } = req.query;

    const filter = { status: 'approved' };

    if (brand) filter.brand = brand;
    if (model) filter.model = model;
    if (fuel_type) filter.fuel_type = fuel_type;
    if (transmission) filter.transmission = transmission;
    if (year) filter.year = parseInt(year);
    if (minYear || maxYear) {
      filter.year = {};
      if (minYear) filter.year.$gte = parseInt(minYear);
      if (maxYear) filter.year.$lte = parseInt(maxYear);
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    if (city) filter['location.city'] = new RegExp(city, 'i');
    if (isInspected === 'true') filter.isInspected = true;
    if (isFeatured === 'true') filter.isFeatured = true;

    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Sort options
    let sort = { createdAt: -1 };
    switch (sortBy) {
      case 'price_asc': sort = { price: 1 }; break;
      case 'price_desc': sort = { price: -1 }; break;
      case 'newest': sort = { createdAt: -1 }; break;
      case 'oldest': sort = { createdAt: 1 }; break;
      case 'most_viewed': sort = { views: -1 }; break;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const [vehicles, total] = await Promise.all([
      Vehicle.find(filter)
        .populate('sellerId', 'name phone avatar')
        .sort(sort)
        .skip(skip)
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
 * @desc    Get nearby vehicles using geospatial query
 * @route   GET /api/vehicles/nearby
 * @access  Public
 */
const getNearbyVehicles = async (req, res, next) => {
  try {
    const { lat, lng, radius = 50 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: 'Latitude and longitude are required' });
    }

    const radiusInMeters = parseFloat(radius) * 1000;

    const vehicles = await Vehicle.find({
      status: 'approved',
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: radiusInMeters
        }
      }
    }).populate('sellerId', 'name phone avatar').limit(50);

    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single vehicle by ID (increments view count)
 * @route   GET /api/vehicles/:id
 * @access  Public
 */
const getVehicleById = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('sellerId', 'name phone avatar email createdAt')
      .populate('inspectionReport')
      .populate('testDriveRequests.buyerId', 'name');

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get seller's own listings
 * @route   GET /api/vehicles/my-listings
 * @access  Private (seller)
 */
const getMyListings = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ sellerId: req.user.id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: vehicles.length, data: vehicles });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a vehicle listing
 * @route   PUT /api/vehicles/:id
 * @access  Private (seller owner or admin)
 */
const updateVehicle = async (req, res, next) => {
  try {
    let vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    // Check ownership (seller who owns or admin)
    if (vehicle.sellerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this listing' });
    }

    const updateData = { ...req.body };
    delete updateData.status; // Only admin can change status
    delete updateData.sellerId;

    // Handle location
    if (req.body.lat && req.body.lng) {
      updateData.location = {
        type: 'Point',
        coordinates: [parseFloat(req.body.lng), parseFloat(req.body.lat)],
        city: req.body.city || vehicle.location.city,
        state: req.body.state || vehicle.location.state,
        address: req.body.address || vehicle.location.address
      };
    }

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(f => f.path.replace(/\\/g, '/'));
      updateData.images = [...vehicle.images, ...newImages];
    }

    vehicle = await Vehicle.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.json({ success: true, data: vehicle });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a vehicle listing
 * @route   DELETE /api/vehicles/:id
 * @access  Private (seller owner or admin)
 */
const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    if (vehicle.sellerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this listing' });
    }

    // Delete images from Cloudinary
    for (const imageUrl of vehicle.images) {
      try {
        const publicId = imageUrl.split('/').slice(-1)[0].split('.')[0];
        await cloudinary.uploader.destroy(`autotrust/${publicId}`);
      } catch (err) {
        console.error('[AutoTrust] Cloudinary delete error:', err.message);
      }
    }

    await Vehicle.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Vehicle listing deleted' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle vehicle in user's wishlist
 * @route   POST /api/vehicles/:id/wishlist
 * @access  Private (buyer)
 */
const toggleWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const vehicleId = req.params.id;
    const index = user.wishlist.indexOf(vehicleId);

    if (index > -1) {
      user.wishlist.splice(index, 1);
    } else {
      user.wishlist.push(vehicleId);
    }

    await user.save();
    const populated = await User.findById(req.user.id).populate('wishlist');

    res.json({
      success: true,
      message: index > -1 ? 'Removed from wishlist' : 'Added to wishlist',
      data: populated.wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Book a test drive for a vehicle
 * @route   POST /api/vehicles/:id/test-drive
 * @access  Private (buyer)
 */
const bookTestDrive = async (req, res, next) => {
  try {
    const { scheduledDate } = req.body;
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    vehicle.testDriveRequests.push({
      buyerId: req.user.id,
      scheduledDate: new Date(scheduledDate),
      status: 'pending'
    });

    await vehicle.save();

    // Notify seller
    await sendNotification({
      userId: vehicle.sellerId,
      type: 'new_listing',
      title: 'Test Drive Request',
      message: `${req.user.name} has requested a test drive for ${vehicle.title}`,
      link: `/seller/dashboard`
    });

    res.json({ success: true, message: 'Test drive booked successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Estimate vehicle price using AI model
 * @route   POST /api/vehicles/estimate-price
 * @access  Private
 */
const estimatePrice = async (req, res, next) => {
  try {
    const { brand, model, year, km_driven, condition_score } = req.body;
    const result = priceEstimator({
      brand,
      model,
      year: parseInt(year),
      km_driven: parseInt(km_driven),
      condition_score: parseInt(condition_score) || 7
    });

    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createVehicle, getAllVehicles, getNearbyVehicles,
  getVehicleById, getMyListings, updateVehicle,
  deleteVehicle, toggleWishlist, bookTestDrive, estimatePrice,
  saveConfiguration
};
