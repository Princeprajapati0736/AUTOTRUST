const mongoose = require('mongoose');

/**
 * Vehicle schema for marketplace listings.
 * Includes geospatial index for location-based search
 * and text index for full-text search.
 */
const vehicleSchema = new mongoose.Schema({
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 1000
  },
  brand: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true,
    min: 1990,
    max: new Date().getFullYear()
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  km_driven: {
    type: Number,
    default: 0
  },
  fuel_type: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'],
    required: true
  },
  transmission: {
    type: String,
    enum: ['Manual', 'Automatic'],
    required: true
  },
  color: String,
  owners: {
    type: Number,
    default: 1
  },
  images: [{
    type: String
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      default: [0, 0]
    },
    city: String,
    state: String,
    address: String
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'sold'],
    default: 'pending'
  },
  isInspected: {
    type: Boolean,
    default: false
  },
  inspectionReport: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InspectionReport'
  },
  inspectionRequested: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  featuredUntil: Date,
  testDriveRequests: [{
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    scheduledDate: Date,
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending'
    }
  }]
}, { timestamps: true });

// Geospatial index for location-based search
vehicleSchema.index({ location: '2dsphere' });

// Text index for search
vehicleSchema.index({ title: 'text', brand: 'text', model: 'text', description: 'text' });

module.exports = mongoose.model('Vehicle', vehicleSchema);
