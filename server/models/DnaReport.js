const mongoose = require('mongoose');

const dnaReportSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  reportId: { type: String, unique: true, required: true }, // e.g., DNA-2026-X8F9
  scores: {
    inspection: { type: Number, min: 0, max: 100, default: 0 },
    odometerAuth: { type: Number, min: 0, max: 100, default: 0 },
    serviceHistory: { type: Number, min: 0, max: 100, default: 0 },
    accidentFree: { type: Number, min: 0, max: 100, default: 0 },
    obdHealth: { type: Number, min: 0, max: 100, default: 0 },
    wearAndTear: { type: Number, min: 0, max: 100, default: 0 } // Tyres + Brakes
  },
  finalScore: { type: Number, min: 0, max: 100, required: true },
  grade: { type: String, enum: ['S', 'A', 'B', 'C', 'D'], required: true },
  summaryText: { type: String, required: true },
  ownershipTimeline: [{
    date: Date,
    city: String,
    eventType: { type: String, enum: ['Purchase', 'Service', 'Accident', 'Transfer'] }
  }],
  qrCodeUrl: String
}, { timestamps: true });

module.exports = mongoose.model('DnaReport', dnaReportSchema);
