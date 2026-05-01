import api from './api';

/** Get chat rooms */
export const getChatRooms = () => api.get('/chat/rooms');

/** Get messages in a room */
export const getMessages = (roomId) => api.get(`/chat/messages/${roomId}`);

/** Send message via HTTP (fallback) */
export const sendMessage = (data) => api.post('/chat/send', data);
