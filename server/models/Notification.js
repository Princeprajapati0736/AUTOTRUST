const mongoose = require('mongoose');

/**
 * Notification schema — stores in-app notifications
 * for price drops, messages, inspection updates, etc.
 */
const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['price_drop', 'new_listing', 'inspection_done', 'message',
      'listing_approved', 'listing_rejected', 'inspection_request'],
    required: true
  },
  title: String,
  message: {
    type: String,
    required: true
  },
  isRead: {
    type: Boolean,
    default: false
  },
  link: String,
  metadata: mongoose.Schema.Types.Mixed
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
