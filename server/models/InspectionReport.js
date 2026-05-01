const mongoose = require('mongoose');

/**
 * InspectionReport schema — stores detailed inspection results
 * including condition scores, risk assessment, and repair estimates.
 */
const inspectionReportSchema = new mongoose.Schema({
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
    required: true
  },
  inspectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  requestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InspectionRequest'
  },
  engineCondition: {
    type: Number,
    min: 1,
    max: 10,
    required: true
  },
  exteriorCondition: {
    type: Number,
    min: 1,
    max: 10,
    required: true
  },
  interiorCondition: {
    type: Number,
    min: 1,
    max: 10,
    required: true
  },
  tyresCondition: {
    type: Number,
    min: 1,
    max: 10,
    required: true
  },
  electricalsCondition: {
    type: Number,
    min: 1,
    max: 10
  },
  accidentHistory: {
    type: Boolean,
    default: false
  },
  floodDamage: {
    type: Boolean,
    default: false
  },
  overallScore: {
    type: Number,
    min: 0,
    max: 10
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High']
  },
  estimatedRepairCost: {
    min: Number,
    max: Number
  },
  remarks: {
    type: String,
    maxlength: 2000
  },
  images: [{
    type: String
  }],
  isVerified: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('InspectionReport', inspectionReportSchema);
