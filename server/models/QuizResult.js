const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional, can be guest
  guestId: String,
  answers: Object,
  archetypeTag: { type: String, enum: ['HATCHBACK', 'SEDAN', 'SUV', 'MUV', 'COMPACT-SUV'] },
  recommendedListings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' }],
  sharedVia: { type: String, enum: ['WhatsApp', 'Instagram', 'Link', 'None'], default: 'None' }
}, { timestamps: true });

module.exports = mongoose.model('QuizResult', quizResultSchema);
