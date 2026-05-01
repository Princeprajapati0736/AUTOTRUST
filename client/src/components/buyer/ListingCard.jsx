import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import { formatCurrency, formatNumber } from '../../utils/formatCurrency';
import { useAuth } from '../../context/AuthContext';
import { toggleWishlist } from '../../services/vehicleService';
import toast from 'react-hot-toast';

// Simple "posted ago" helper
const postedAgo = (dateStr) => {
  if (!dateStr) return '';
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (diff === 0) return 'NEW STOCK';
  if (diff === 1) return 'ADDED YESTERDAY';
  return `LISTED ${diff} DAYS AGO`;
};

/**
 * Editorial Listing Card - Rybrook BMW style.
 * Sharp edges, stark typography, large edge-to-edge images.
 */
const ListingCard = ({ vehicle, onWishlistChange, listView = false, darkTheme = false }) => {
  const { user, wishlistIds, toggleWishlistLocal } = useAuth();
  const [currentImage, setCurrentImage] = useState(0);
  const isWishlisted = wishlistIds.includes(vehicle._id);
  const images = vehicle.images?.length > 0
    ? vehicle.images
    : ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop'];

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user || user.role !== 'buyer') {
      toast.error('GUEST ACCESS DENIED. LOGIN REQUIRED.');
      return;
    }
    try {
      toggleWishlistLocal(vehicle._id);
      const { data } = await toggleWishlist(vehicle._id);
      if (onWishlistChange) onWishlistChange(data.data);
      toast.success(isWishlisted ? 'REMOVED FROM SAVED' : 'SAVED TO WISHLIST');
    } catch (err) {
      toggleWishlistLocal(vehicle._id);
      toast.error('SYSTEM ERROR. PLEASE RETRY.');
    }
  };

  const imgSrc = (src) => {
    if (!src) return '';
    const normalized = src.toString().replace(/\\/g, '/');
    return normalized.startsWith('http') ? normalized : `http://localhost:5000/${normalized}`;
  };
  
  const posted = postedAgo(vehicle.createdAt);

  const bgClass = darkTheme ? 'bg-black text-white' : 'bg-white text-black';
  const borderClass = darkTheme ? 'border-gray-800' : 'border-gray-200';
  const textMutedClass = darkTheme ? 'text-gray-400' : 'text-gray-500';
  const badgeClass = darkTheme ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-200';

  /* ── Horizontal List View ── */
  if (listView) {
    return (
      <Link to={`/vehicles/${vehicle._id}`} className="group block">
        <article className={`${bgClass} border ${borderClass} flex flex-col md:flex-row hover:border-blue-600 transition-colors uppercase tracking-widest`}>
          {/* Thumbnail */}
          <div className="relative w-full md:w-72 shrink-0 h-48 bg-gray-100 overflow-hidden">
            <img
              src={imgSrc(images[0])}
              alt={`${vehicle.brand} ${vehicle.model}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {vehicle.isFeatured && (
              <span className="absolute top-0 left-0 bg-black text-white text-[9px] font-bold px-3 py-1.5 border-b border-r border-gray-800">
                FEATURED
              </span>
            )}
          </div>
          {/* Content */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className={`font-black text-xl truncate group-hover:text-blue-600 transition-colors`}>
                  {vehicle.year} {vehicle.brand} <br className="hidden md:block" /> {vehicle.model}
                </h3>
                <div className={`flex flex-wrap items-center gap-2 mt-3 text-[10px] font-bold ${textMutedClass}`}>
                  <span>{vehicle.fuel_type}</span>
                  <span>|</span>
                  <span>{vehicle.transmission}</span>
                  <span>|</span>
                  <span>{formatNumber(vehicle.km_driven)} KM</span>
                </div>
              </div>
              <button onClick={handleWishlist} className={`p-2 transition-colors ${darkTheme ? 'hover:bg-gray-900' : 'hover:bg-gray-100'}`}>
                {isWishlisted ? <HeartSolid className="w-5 h-5 text-blue-600" /> : <HeartIcon className="w-5 h-5" />}
              </button>
            </div>
            
            <div className={`mt-6 pt-4 border-t ${borderClass} flex items-end justify-between`}>
              <div>
                <span className="text-2xl font-black">{formatCurrency(vehicle.price)}</span>
                <p className={`text-[10px] font-bold ${textMutedClass} mt-1`}>FINANCE FROM {formatCurrency(Math.floor(vehicle.price / 60))}/MO</p>
              </div>
              {vehicle.isInspected && (
                <span className={`text-[9px] font-bold px-2 py-1 border ${borderClass} flex items-center gap-1`}>
                  <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-1.998A11.954 11.954 0 0110 1.944zM6.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l5-5a1 1 0 00-1.414-1.414L9 11.586 6.707 9.293z" clipRule="evenodd" /></svg>
                  VERIFIED
                </span>
              )}
            </div>
          </div>
        </article>
      </Link>
    );
  }

  /* ── Default Grid View ── */
  return (
    <Link to={`/vehicles/${vehicle._id}`} className="group block h-full">
      <article className={`${bgClass} border ${borderClass} hover:border-blue-600 transition-colors h-full flex flex-col uppercase tracking-widest`}>
        {/* Image section */}
        <div className="relative h-60 overflow-hidden bg-gray-100 shrink-0">
          <img
            src={imgSrc(images[currentImage])}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-0 w-full flex justify-center gap-1 z-10">
              {images.slice(0, 5).map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); setCurrentImage(i); }}
                  className={`h-1 transition-all ${i === currentImage ? 'bg-white w-6' : 'bg-white/50 w-2 hover:bg-white/80'}`}
                />
              ))}
            </div>
          )}

          {/* Minimalist badging */}
          <div className="absolute top-0 left-0 flex flex-col">
            {vehicle.isFeatured && (
              <span className="bg-blue-600 text-white text-[9px] font-bold px-3 py-1.5 shadow-sm">
                FEATURED
              </span>
            )}
          </div>

          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 p-2 bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white hover:text-black transition-colors text-white`}
          >
            {isWishlisted ? (
              <HeartSolid className="w-5 h-5 text-blue-500" />
            ) : (
              <HeartIcon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 relative">
          
          <div className="flex justify-between items-start gap-2">
             <h3 className={`font-black text-xl leading-tight group-hover:text-blue-600 transition-colors line-clamp-2`}>
               {vehicle.year} {vehicle.brand} {vehicle.model}
             </h3>
             {vehicle.isInspected && (
               <svg className="w-5 h-5 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-1.998A11.954 11.954 0 0110 1.944zM6.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l5-5a1 1 0 00-1.414-1.414L9 11.586 6.707 9.293z" clipRule="evenodd" /></svg>
             )}
          </div>
          
          <p className={`text-[10px] font-bold ${textMutedClass} mt-2 line-clamp-1`}>{vehicle.title || 'STANDARD CONFIGURATION'}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {[vehicle.fuel_type, vehicle.transmission, `${formatNumber(vehicle.km_driven)} KM`].map((badge, idx) => (
              <span key={idx} className={`text-[9px] font-bold ${badgeClass} px-2 py-1 border`}>
                {badge}
              </span>
            ))}
          </div>

          <div className={`mt-auto pt-6 border-t ${borderClass} flex items-end justify-between`}>
            <div>
              <span className="text-2xl font-black block">
                {formatCurrency(vehicle.price)}
              </span>
              <p className={`text-[10px] font-bold ${textMutedClass} mt-1`}>
                FINANCE @ {formatCurrency(Math.floor(vehicle.price / 60))}/M
              </p>
            </div>
          </div>
          
        </div>
      </article>
    </Link>
  );
};

export default ListingCard;
