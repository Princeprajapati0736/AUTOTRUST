import api from './api';

/** Get all users */
export const getAllUsers = (params) => api.get('/admin/users', { params });

/** Block/unblock user */
export const blockUser = (id) => api.put(`/admin/users/${id}/block`);

/** Approve inspector */
export const approveInspector = (id) => api.put(`/admin/users/${id}/approve-inspector`);

/** Get all listings (admin) */
export const getAllListings = (params) => api.get('/admin/listings', { params });

/** Approve listing */
export const approveListing = (id) => api.put(`/admin/listings/${id}/approve`);

/** Reject listing */
export const rejectListing = (id, data) => api.put(`/admin/listings/${id}/reject`, data);

/** Get analytics */
export const getAnalytics = () => api.get('/admin/analytics');

/** Get all transactions */
export const getAllTransactions = (params) => api.get('/admin/transactions', { params });
