const mongoose = require('mongoose');

const referralSchema = new mongoose.Schema({
  referrerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  referredUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  rewardAmount: { type: Number, default: 2000 }, // Wallet cash
  saleAmount: Number // If referral was a seller (0.5% cut)
}, { timestamps: true });

module.exports = mongoose.model('Referral', referralSchema);
