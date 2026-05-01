import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

/**
 * AuthProvider — manages user authentication state.
 * Provides login, register, logout, and updateUser functions.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('autotrust_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('autotrust_token'));
  const [loading, setLoading] = useState(false);
  const [wishlistIds, setWishlistIds] = useState([]);

  // Sync wishlist from server
  const syncWishlist = async () => {
    if (!token || !user || user.role !== 'buyer') return;
    try {
      const { data } = await api.get('/users/wishlist');
      setWishlistIds(data.data.map(v => v._id));
    } catch (err) {
      console.error('[AutoTrust] Wishlist sync error:', err.message);
    }
  };

  // Run sync on load/token change
  useEffect(() => {
    syncWishlist();
  }, [token, user?.id]);

  const toggleWishlistLocal = (vehicleId) => {
    setWishlistIds(prev => 
      prev.includes(vehicleId) 
        ? prev.filter(id => id !== vehicleId) 
        : [...prev, vehicleId]
    );
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('autotrust_token', data.token);
      localStorage.setItem('autotrust_user', JSON.stringify(data.user));
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', formData);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('autotrust_token', data.token);
      localStorage.setItem('autotrust_user', JSON.stringify(data.user));
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('autotrust_token');
    localStorage.removeItem('autotrust_user');
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('autotrust_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, token, loading, login, register, logout, updateUser,
      wishlistIds, syncWishlist, toggleWishlistLocal 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
