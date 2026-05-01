const mongoose = require('mongoose');

const fractionalShareSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  totalShares: { type: Number, required: true },
  pricePerShare: { type: Number, required: true },
  targetRaise: { type: Number, required: true },
  raisedAmount: { type: Number, default: 0 },
  deadline: { type: Date, required: true },
  investors: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    sharesOwned: Number,
    investedAmount: Number,
    timestamp: { type: Date, default: Date.now }
  }],
  status: { type: String, enum: ['Funding', 'Active', 'Sold'], default: 'Funding' }
}, { timestamps: true });

module.exports = mongoose.model('FractionalShare', fractionalShareSchema);
