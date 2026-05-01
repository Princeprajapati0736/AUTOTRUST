const mongoose = require('mongoose');

const dealBattleSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  offers: [{
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: Number,
    isWinner: { type: Boolean, default: false },
    timestamp: { type: Date, default: Date.now }
  }],
  durationMinutes: { type: Number, enum: [10, 20, 30], required: true },
  startTime: { type: Date, default: Date.now },
  endTime: { type: Date, required: true },
  status: { type: String, enum: ['Active', 'Completed', 'Cancelled'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('DealBattle', dealBattleSchema);
