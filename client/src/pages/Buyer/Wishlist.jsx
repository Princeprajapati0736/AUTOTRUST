import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import ListingCard from '../../components/buyer/ListingCard';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';

/**
 * Wishlist page showing buyer's saved vehicles.
 */
const Wishlist = () => {
  const { wishlistIds } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const { data } = await api.get('/users/wishlist');
      setVehicles(data.data || []);
    } catch (err) {
      console.error('[AutoTrust] Wishlist fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-100 pb-8">
        <div>
          <span className="text-[10px] font-bold text-amber-500 tracking-[0.3em] uppercase block mb-3">Your Curation</span>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tighter">Saved <span className="text-gray-400">Collection.</span></h1>
        </div>
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{wishlistIds.length} Vehicles Reserved</p>
      </div>

      {loading ? (
        <Loader type="card" count={4} />
      ) : vehicles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {vehicles.map(v => (
            <div key={v._id} className="animate-fade-in">
              <ListingCard vehicle={v} onWishlistChange={fetchWishlist} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl">💛</div>
          <p className="text-2xl font-extrabold text-gray-900 tracking-tight">Your collection is empty.</p>
          <p className="text-sm text-gray-500 mt-2 mb-10 max-w-xs mx-auto">Explore the AutoTrust landmark and curate your dream spec to see them here.</p>
          <Link to="/browse" className="inline-block bg-black text-white font-extrabold px-10 py-4 rounded-full hover:bg-gray-800 transition shadow-2xl text-sm uppercase tracking-widest">
            Explore Showroom
          </Link>
        </div>
      )}
    </main>
  );
};

export default Wishlist;
