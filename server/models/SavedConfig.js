const mongoose = require('mongoose');

const SavedConfigSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    default: 'My Dream Configuration'
  },
  config: {
    selectedColor: Object,
    selectedWheel: Object,
    selectedCaliper: Object,
    selectedInterior: Object,
    selectedAccessories: Array,
    totalPrice: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SavedConfig', SavedConfigSchema);
