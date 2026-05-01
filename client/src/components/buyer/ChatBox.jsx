import { useState, useEffect, useRef } from 'react';
import { useSocket } from '../../context/SocketContext';
import { useAuth } from '../../context/AuthContext';
import { getMessages } from '../../services/chatService';
import { XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { timeAgo } from '../../utils/formatCurrency';

/**
 * Floating chat widget for real-time messaging.
 * @param {{ roomId: string, otherUser: Object, vehicle: Object, isOpen: boolean, onClose: Function }} props
 */
const ChatBox = ({ roomId, otherUser, vehicle, isOpen, onClose }) => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (isOpen && roomId) {
      loadMessages();
      if (socket) {
        socket.emit('join_room', roomId);
        socket.on('receive_message', handleNewMessage);
        socket.on('typing', handleTyping);
        socket.on('messages_read', () => {});
      }
    }
    return () => {
      if (socket) {
        socket.off('receive_message', handleNewMessage);
        socket.off('typing', handleTyping);
      }
    };
  }, [isOpen, roomId, socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = async () => {
    try {
      const { data } = await getMessages(roomId);
      setMessages(data.data || []);
    } catch (err) {
      console.error('[AutoTrust] Load messages error:', err);
    }
  };

  const handleNewMessage = (msg) => {
    setMessages(prev => [...prev, msg]);
    setTyping(false);
  };

  const handleTyping = ({ userId, isTyping }) => {
    if (userId !== user.id) setTyping(isTyping);
  };

  const handleSend = () => {
    if (!input.trim() || !socket) return;

    socket.emit('send_message', {
      roomId,
      senderId: user.id,
      receiverId: otherUser._id || otherUser.id,
      vehicleId: vehicle?._id,
      message: input.trim()
    });

    setInput('');
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (socket) {
      socket.emit('typing', { roomId, userId: user.id, isTyping: true });
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing', { roomId, userId: user.id, isTyping: false });
      }, 1500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-slide-up"
      style={{ height: '480px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold shrink-0">
            {(otherUser?.name || 'U')[0]}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{otherUser?.name || 'User'}</p>
            {vehicle && <p className="text-[10px] opacity-80 truncate">{vehicle.title}</p>}
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition">
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50">
        {messages.map((msg, i) => {
          const isMine = (msg.senderId?._id || msg.senderId) === user.id;
          return (
            <div key={i} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${
                isMine
                  ? 'bg-blue-600 text-white rounded-br-md'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-md'
              }`}>
                <p>{msg.message}</p>
                <p className={`text-[10px] mt-1 ${isMine ? 'text-blue-200' : 'text-gray-400'}`}>
                  {timeAgo(msg.createdAt)}
                </p>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {typing && (
          <div className="flex gap-1 px-3 py-2">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 p-3 border-t border-gray-100 bg-white">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-40"
        >
          <PaperAirplaneIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
