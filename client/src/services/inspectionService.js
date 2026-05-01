import api from './api';

/** Request inspection for a vehicle */
export const requestInspection = (vehicleId, data) =>
  api.post(`/inspection/request/${vehicleId}`, data);

/** Get pending inspection requests */
export const getPendingRequests = () => api.get('/inspection/pending');

/** Accept inspection request */
export const acceptRequest = (requestId) => api.put(`/inspection/accept/${requestId}`);

/** Reject inspection request */
export const rejectRequest = (requestId) => api.put(`/inspection/reject/${requestId}`);

/** Submit inspection report */
export const submitReport = (vehicleId, formData) =>
  api.post(`/inspection/report/${vehicleId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

/** Get inspection report for a vehicle */
export const getReport = (vehicleId) => api.get(`/inspection/report/${vehicleId}`);
