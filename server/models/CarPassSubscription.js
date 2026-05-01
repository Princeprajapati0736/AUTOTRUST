const mongoose = require('mongoose');

const carPassSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: String, default: 'Standard' },
  monthlyFee: { type: Number, default: 299 },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date },
  status: { type: String, enum: ['Active', 'Cancelled', 'PastDue'], default: 'Active' },
  benefitsRedeemed: {
    freeInspections: { type: Number, default: 0 },
    rcTransfers: { type: Number, default: 0 }
  }
}, { timestamps: true });

module.exports = mongoose.model('CarPassSubscription', carPassSchema);
