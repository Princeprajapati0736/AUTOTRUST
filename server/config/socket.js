const { Server } = require('socket.io');
const Chat = require('../models/Chat');

let io;

/**
 * Initializes Socket.io server and sets up event handlers for
 * real-time chat, notifications, and typing indicators.
 * @param {import('http').Server} server - HTTP server instance
 * @returns {Server} Socket.io server instance
 */
const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    console.log('[AutoTrust] Socket connected:', socket.id);

    // Join user's personal room for notifications
    socket.on('join_user_room', (userId) => {
      socket.join(`user_${userId}`);
      console.log(`[AutoTrust] User ${userId} joined personal room`);
    });

    // Join chat room
    socket.on('join_room', (roomId) => {
      socket.join(roomId);
      console.log(`[AutoTrust] Socket ${socket.id} joined room ${roomId}`);
    });

    // Handle sending messages
    socket.on('send_message', async (data) => {
      const { roomId, senderId, receiverId, vehicleId, message, messageType } = data;
      try {
        const newMessage = await Chat.create({
          roomId,
          senderId,
          receiverId,
          vehicleId,
          message,
          messageType: messageType || 'text'
        });
        const populated = await newMessage.populate('senderId', 'name avatar');

        // Emit to room
        io.to(roomId).emit('receive_message', populated);

        // Notify receiver
        io.to(`user_${receiverId}`).emit('new_notification', {
          type: 'message',
          title: 'New Message',
          message: 'You have a new message'
        });
      } catch (error) {
        console.error('[AutoTrust] Socket send_message error:', error.message);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing', ({ roomId, userId, isTyping }) => {
      socket.to(roomId).emit('typing', { userId, isTyping });
    });

    // Mark messages as read
    socket.on('mark_read', async ({ roomId, userId }) => {
      try {
        await Chat.updateMany(
          { roomId, receiverId: userId, isRead: false },
          { isRead: true, readAt: new Date() }
        );
        io.to(roomId).emit('messages_read', { userId });
      } catch (error) {
        console.error('[AutoTrust] Socket mark_read error:', error.message);
      }
    });

    socket.on('disconnect', () => {
      console.log('[AutoTrust] Socket disconnected:', socket.id);
    });
  });

  return io;
};

/**
 * Returns the initialized Socket.io server instance.
 * @returns {Server}
 * @throws {Error} If socket is not initialized
 */
const getIO = () => {
  if (!io) throw new Error('Socket not initialized');
  return io;
};

module.exports = { initSocket, getIO };
