const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  lender: { type: String, required: true },
  principalAmount: { type: Number, required: true },
  baseInterestRate: { type: Number, required: true },
  tenureMonths: { type: Number, required: true },
  baseEmi: { type: Number, required: true },
  currentMonthlyKm: { type: Number, default: 0 },
  obdSyncHistory: [{
    month: String, // e.g., '2026-04'
    kmDriven: Number,
    engineHours: Number,
    adjustedEmi: Number,
    syncedAt: Date
  }],
  status: { type: String, enum: ['Under Review', 'Approved', 'Active', 'Closed', 'Rejected'], default: 'Under Review' }
}, { timestamps: true });

module.exports = mongoose.model('Loan', loanSchema);
