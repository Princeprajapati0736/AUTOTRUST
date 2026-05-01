const Chat = require('../models/Chat');
const User = require('../models/User');

/**
 * @desc    Get all chat rooms for the current user
 * @route   GET /api/chat/rooms
 * @access  Private
 */
const getChatRooms = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get all unique room IDs for this user
    const chats = await Chat.aggregate([
      {
        $match: {
          $or: [
            { senderId: req.user._id },
            { receiverId: req.user._id }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: '$roomId',
          lastMessage: { $first: '$message' },
          lastMessageAt: { $first: '$createdAt' },
          senderId: { $first: '$senderId' },
          receiverId: { $first: '$receiverId' },
          vehicleId: { $first: '$vehicleId' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [
                  { $eq: ['$receiverId', req.user._id] },
                  { $eq: ['$isRead', false] }
                ]},
                1,
                0
              ]
            }
          }
        }
      },
      { $sort: { lastMessageAt: -1 } }
    ]);

    // Populate user and vehicle info
    const rooms = await Promise.all(chats.map(async (chat) => {
      const otherUserId = chat.senderId.toString() === userId
        ? chat.receiverId
        : chat.senderId;

      const otherUser = await User.findById(otherUserId).select('name avatar');
      let vehicle = null;
      if (chat.vehicleId) {
        const Vehicle = require('../models/Vehicle');
        vehicle = await Vehicle.findById(chat.vehicleId).select('title images price');
      }

      return {
        roomId: chat._id,
        lastMessage: chat.lastMessage,
        lastMessageAt: chat.lastMessageAt,
        unreadCount: chat.unreadCount,
        otherUser,
        vehicle
      };
    }));

    res.json({ success: true, data: rooms });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all messages in a chat room
 * @route   GET /api/chat/messages/:roomId
 * @access  Private
 */
const getMessages = async (req, res, next) => {
  try {
    const { roomId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const messages = await Chat.find({ roomId })
      .populate('senderId', 'name avatar')
      .sort({ createdAt: 1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    // Mark messages as read
    await Chat.updateMany(
      { roomId, receiverId: req.user.id, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Send a message (HTTP fallback)
 * @route   POST /api/chat/send
 * @access  Private
 */
const sendMessage = async (req, res, next) => {
  try {
    const { roomId, receiverId, vehicleId, message, messageType } = req.body;

    const chat = await Chat.create({
      roomId,
      senderId: req.user.id,
      receiverId,
      vehicleId,
      message,
      messageType: messageType || 'text'
    });

    const populated = await chat.populate('senderId', 'name avatar');

    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

module.exports = { getChatRooms, getMessages, sendMessage };
