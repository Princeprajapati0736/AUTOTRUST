import api from './api';

/** @param {{ email: string, password: string }} data */
export const loginUser = (data) => api.post('/auth/login', data);

/** @param {{ name: string, email: string, password: string, role: string, phone?: string }} data */
export const registerUser = (data) => api.post('/auth/register', data);

export const getMe = () => api.get('/auth/me');

/** @param {Object} data */
export const updateProfile = (data) => api.put('/auth/update-profile', data);

/** @param {{ currentPassword: string, newPassword: string }} data */
export const changePassword = (data) => api.post('/auth/change-password', data);
