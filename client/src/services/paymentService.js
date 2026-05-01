import api from './api';

/** Create Razorpay order */
export const createOrder = (data) => api.post('/payment/create-order', data);

/** Verify payment */
export const verifyPayment = (data) => api.post('/payment/verify', data);
