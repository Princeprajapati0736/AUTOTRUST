import axios from 'axios';

/**
 * Axios instance with base URL, JWT interceptor, and global error handling.
 */
const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('autotrust_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('autotrust_token');
      localStorage.removeItem('autotrust_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
