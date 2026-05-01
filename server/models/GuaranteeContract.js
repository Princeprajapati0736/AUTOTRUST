const mongoose = require('mongoose');

const guaranteeContractSchema = new mongoose.Schema({
  contractId: { type: String, unique: true, required: true },
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  purchasePrice: { type: Number, required: true },
  guaranteedBuybackPrice: { type: Number, required: true },
  buybackDate: { type: Date, required: true }, // Exactly 2 years from purchase
  conditions: {
    maxKm: { type: Number, default: 60000 },
    noMajorAccident: { type: Boolean, default: true }
  },
  status: { type: String, enum: ['Active', 'Claimed', 'Breached', 'Expired'], default: 'Active' },
  signatureUrl: String
}, { timestamps: true });

module.exports = mongoose.model('GuaranteeContract', guaranteeContractSchema);
