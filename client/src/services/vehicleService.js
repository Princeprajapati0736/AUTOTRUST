import api from './api';

/** Get all approved vehicles with filters */
export const getVehicles = (params) => api.get('/vehicles', { params });

/** Get nearby vehicles */
export const getNearbyVehicles = (params) => api.get('/vehicles/nearby', { params });

/** Get single vehicle by ID */
export const getVehicleById = (id) => api.get(`/vehicles/${id}`);

/** Get seller's listings */
export const getMyListings = () => api.get('/vehicles/my-listings');

/** Create vehicle listing (FormData for images) */
export const createVehicle = (formData) =>
  api.post('/vehicles', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

/** Update vehicle listing */
export const updateVehicle = (id, formData) =>
  api.put(`/vehicles/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

/** Delete vehicle listing */
export const deleteVehicle = (id) => api.delete(`/vehicles/${id}`);

/** Toggle wishlist */
export const toggleWishlist = (id) => api.post(`/vehicles/${id}/wishlist`);

/** Book test drive */
export const bookTestDrive = (id, data) => api.post(`/vehicles/${id}/test-drive`, data);

/** Estimate price */
export const estimatePrice = (data) => api.post('/vehicles/estimate-price', data);
