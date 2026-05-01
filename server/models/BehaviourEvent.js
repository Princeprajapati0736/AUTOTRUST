const mongoose = require('mongoose');

const behaviourEventSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  sessionId: { type: String, required: true }, // Anonymous or logged in
  timeOnPageSeconds: { type: Number, default: 0 },
  zoomEvents: { type: Number, default: 0 },
  gallerySwipes: { type: Number, default: 0 },
  loanCalculatorUsed: { type: Boolean, default: false },
  shareClicked: { type: Boolean, default: false },
  heatScoreContribution: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('BehaviourEvent', behaviourEventSchema);
