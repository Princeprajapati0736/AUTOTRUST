import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationBell from './NotificationBell';
import { Bars3Icon, XMarkIcon, UserCircleIcon, HeartIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

/**
 * Main navigation bar: Rybrook BMW Editorial Aesthetic.
 * Sharp corners, stark black & white, highly structured.
 */
const Navbar = () => {
  const { user, logout, wishlistIds } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileOpen(false);
    setMobileOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    const routes = {
      buyer: '/browse',
      seller: '/seller/dashboard',
      inspector: '/inspector/dashboard',
      admin: '/admin/dashboard'
    };
    return routes[user.role] || '/';
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 uppercase tracking-widest font-sans">
      {/* Top Utility Bar (Classic Dealership Style) */}
      <div className="hidden lg:block bg-black text-white text-[10px] py-2">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-6 text-gray-400">
            <span className="hover:text-white cursor-pointer transition-colors">Toll Free: 1800 24 24 24</span>
            <Link to="/showrooms" className="hover:text-white transition-colors">Find a Dealership</Link>
          </div>
          <div className="flex gap-6 text-gray-400">
            <Link to="/corporate" className="hover:text-white transition-colors">Corporate Sales</Link>
            <Link to="/careers" className="hover:text-white transition-colors">Careers</Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Segment */}
          <div className="flex items-center h-full">
            <Link to="/" className="flex items-center shrink-0 pr-8 border-r border-gray-200 h-full">
              <span className="text-2xl font-black text-black tracking-tighter">AUTOTRUST</span>
              <span className="text-2xl font-light text-gray-400 tracking-tighter ml-1">M</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8 pl-8 h-full">
              <Link to="/browse" className="text-xs font-semibold text-black hover:text-blue-600 transition-colors h-full flex items-center border-b-2 border-transparent hover:border-blue-600">USED CARS</Link>

              <Link to="/expert-reviews" className="text-xs font-semibold text-black hover:text-blue-600 transition-colors h-full flex items-center border-b-2 border-transparent hover:border-blue-600">DNA REPORTS</Link>
              <a href="http://localhost:5174/" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-black hover:text-blue-600 transition-colors h-full flex items-center border-b-2 border-transparent hover:border-blue-600">TUNING STUDIO</a>
              <Link to="/services" className="text-xs font-semibold text-black hover:text-blue-600 transition-colors h-full flex-items-center border-b-2 border-transparent hover:border-blue-600">OWNERSHIP</Link>
              <Link to="/offers" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors h-full flex-items-center border-b-2 border-transparent hover:border-blue-600 animate-pulse">OFFERS</Link>
            </div>
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-6 h-full">
            {!user ? (
              <>
                <Link to="/login" className="text-xs font-bold text-gray-500 hover:text-black transition-colors">
                  LOGIN
                </Link>
                <Link to="/register" className="text-xs font-bold bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors flex items-center gap-2">
                  REGISTER <span className="opacity-50">→</span>
                </Link>
              </>
            ) : (
              <>
                {user.role === 'buyer' && (
                  <Link to="/wishlist" className="relative p-2 text-black hover:text-blue-600 transition-colors">
                    <HeartIcon className="w-5 h-5" />
                    {wishlistIds.length > 0 && (
                      <span className="absolute top-0 right-0 bg-blue-600 text-white text-[9px] font-bold px-1 py-0.5 min-w-[16px] text-center border border-white">
                        {wishlistIds.length}
                      </span>
                    )}
                  </Link>
                )}
                <NotificationBell />
                <div className="relative h-full flex items-center">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-3 pl-4 border-l border-gray-200 h-10 hover:opacity-70 transition-opacity"
                  >
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 object-cover rounded-sm" />
                    ) : (
                      <div className="w-8 h-8 bg-gray-100 flex items-center justify-center border border-gray-200">
                        <UserCircleIcon className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                    <span className="text-xs font-bold text-black max-w-[100px] truncate">{user.name}</span>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 top-[100%] w-64 bg-white border border-gray-200 shadow-2xl z-50">
                      <div className="p-4 border-b border-gray-100 bg-gray-50">
                        <p className="text-xs font-bold text-black truncate">{user.name}</p>
                        <p className="text-[10px] text-gray-500 mt-1">{user.role}</p>
                      </div>
                      <div className="py-2">
                        <Link to={getDashboardLink()} onClick={() => setProfileOpen(false)} className="block px-4 py-3 text-xs font-medium text-black hover:bg-gray-50 hover:text-blue-600">
                          PORTAL DASHBOARD
                        </Link>
                        {user.role === 'buyer' && (
                          <Link to="/wishlist" onClick={() => setProfileOpen(false)} className="block px-4 py-3 text-xs font-medium text-black hover:bg-gray-50 hover:text-blue-600">
                            SAVED VEHICLES
                          </Link>
                        )}
                      </div>
                      <div className="border-t border-gray-100 p-2">
                        <button onClick={handleLogout} className="w-full text-left px-2 py-3 text-xs font-bold text-red-600 hover:bg-red-50">
                          SIGN OUT
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-black"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <XMarkIcon className="w-8 h-8" /> : <Bars3Icon className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-black text-white min-h-screen z-50">
          <div className="px-6 py-8 flex flex-col gap-6 text-sm font-light tracking-widest">
            <Link to="/browse" onClick={() => setMobileOpen(false)} className="border-b border-gray-800 pb-4 hover:text-blue-500">USED VEHICLES</Link>

            <Link to="/expert-reviews" onClick={() => setMobileOpen(false)} className="border-b border-gray-800 pb-4 hover:text-blue-500">REPORTS & DNA</Link>
            <a href="http://localhost:5174/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="border-b border-gray-800 pb-4 hover:text-blue-500 block">TUNING STUDIO</a>
            
            {user && (
              <Link to={getDashboardLink()} onClick={() => setMobileOpen(false)} className="border-b border-gray-800 pb-4 hover:text-blue-500">DASHBOARD</Link>
            )}
            
            {!user ? (
              <div className="pt-8 flex flex-col gap-4">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full text-center py-4 border border-white hover:bg-white hover:text-black transition-colors font-bold">LOG IN</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="w-full text-center py-4 bg-white text-black font-bold">REGISTER SECURELY</Link>
              </div>
            ) : (
              <button onClick={handleLogout} className="text-left text-gray-500 hover:text-white pt-8">SIGN OUT PROTOCOL</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;