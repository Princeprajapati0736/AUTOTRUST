const Notification = require('../models/Notification');
const { getIO } = require('../config/socket');

/**
 * Creates a notification and emits it in real-time via Socket.io.
 * @param {Object} params
 * @param {string} params.userId - Target user's ObjectId
 * @param {string} params.type - Notification type enum
 * @param {string} params.title - Notification title
 * @param {string} params.message - Notification message body
 * @param {string} [params.link] - Optional link URL
 * @param {Object} [params.metadata] - Optional metadata
 * @returns {Promise<Object>} Created notification document
 */
const sendNotification = async ({ userId, type, title, message, link, metadata }) => {
  try {
    const notification = await Notification.create({
      userId, type, title, message, link, metadata
    });

    // Emit real-time notification to user's room
    try {
      const io = getIO();
      io.to(`user_${userId}`).emit('new_notification', notification);
    } catch (socketError) {
      console.error('[AutoTrust] Socket not available for notification:', socketError.message);
    }

    return notification;
  } catch (error) {
    console.error('[AutoTrust] Notification error:', error.message);
  }
};

module.exports = { sendNotification };
