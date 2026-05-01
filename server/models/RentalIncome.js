const mongoose = require('mongoose');

const rentalIncomeSchema = new mongoose.Schema({
  fractionalShareId: { type: mongoose.Schema.Types.ObjectId, ref: 'FractionalShare', required: true },
  month: { type: String, required: true }, // e.g., '2026-04'
  grossRevenue: { type: Number, required: true },
  platformFee: { type: Number, required: true }, // Usually 20%
  netDistributable: { type: Number, required: true },
  distributions: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amountPaid: Number,
    status: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' }
  }]
}, { timestamps: true });

module.exports = mongoose.model('RentalIncome', rentalIncomeSchema);
