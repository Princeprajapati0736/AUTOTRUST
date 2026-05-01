const express = require('express');
const router = express.Router();
const { getChatRooms, getMessages, sendMessage } = require('../controllers/chatController');
const { handleAIChat } = require('../controllers/aiChatController');
const { protect } = require('../middleware/authMiddleware');

/**
 * Chat routes for real-time messaging
 */
router.get('/rooms', protect, getChatRooms);
router.get('/messages/:roomId', protect, getMessages);
router.post('/send', protect, sendMessage);

/**
 * AI Assistant Chat Route
 */
router.post('/ai', handleAIChat);

module.exports = router;
