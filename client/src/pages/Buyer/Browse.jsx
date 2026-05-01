import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getVehicles, getNearbyVehicles } from '../../services/vehicleService';
import ListingCard from '../../components/buyer/ListingCard';
import FilterBar from '../../components/buyer/FilterBar';
import Loader from '../../components/common/Loader';
import { Squares2X2Icon, ListBulletIcon, FireIcon } from '@heroicons/react/24/outline';
import InstantValuationModal from '../../components/buyer/InstantValuationModal';

const TRENDING_SEARCHES = ['Swift', 'Creta', 'Nexon', 'Fortuner', 'i20', 'Baleno', 'Thar', 'Seltos', 'City', 'XUV700'];
const PRICE_BANDS = [
  { label: 'Below ₹3L', min: '', max: '300000' },
  { label: '₹3L – ₹6L', min: '300000', max: '600000' },
  { label: '₹6L – ₹10L', min: '600000', max: '1000000' },
  { label: '₹10L – ₹15L', min: '1000000', max: '1500000' },
  { label: '₹15L+', min: '1500000', max: '' },
];

/**
 * Browse vehicles page with sidebar filters and paginated grid.
 */
const Browse = () => {
  const [searchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [activePriceBand, setActivePriceBand] = useState(null);
  const [isValuationOpen, setIsValuationOpen] = useState(false);

  const [filters, setFilters] = useState({
    brand: searchParams.get('brand') || '',
    model: searchParams.get('model') || '',
    fuel_type: searchParams.get('fuel_type') || '',
    transmission: searchParams.get('transmission') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minYear: searchParams.get('minYear') || '',
    maxYear: searchParams.get('maxYear') || '',
    maxKm: searchParams.get('maxKm') || '',
    owner: searchParams.get('owner') || '',
    bodyType: searchParams.get('bodyType') || '',
    city: searchParams.get('city') || '',
    isInspected: searchParams.get('isInspected') === 'true',
    isFeatured: searchParams.get('isFeatured') || '',
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'newest'
  });

  useEffect(() => {
    fetchVehicles();
  }, [currentPage, filters]); // Re-fetch when filters change too

  // Sync state with URL parameters (for logo clicks and back/forward navigation)
  useEffect(() => {
    const brandParam = searchParams.get('brand');
    if (brandParam !== filters.brand) {
      setFilters(prev => ({ ...prev, brand: brandParam || '' }));
      setCurrentPage(1);
    }
  }, [searchParams]);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: 12 };
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== '' && v !== false) params[k] = v;
      });
      const { data } = await getVehicles(params);
      setVehicles(data.data || []);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('[AutoTrust] Browse fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    setCurrentPage(1);
    fetchVehicles();
  };

  const handleReset = () => {
    setFilters({
      brand: '', model: '', fuel_type: '', transmission: '',
      minPrice: '', maxPrice: '', minYear: '', maxYear: '',
      maxKm: '', owner: '', bodyType: '',
      city: '', isInspected: false, isFeatured: '', search: '', sortBy: 'newest'
    });
    setActivePriceBand(null);
    setCurrentPage(1);
    setTimeout(fetchVehicles, 0);
  };

  const handlePriceBand = (band) => {
    const isActive = activePriceBand?.label === band.label;
    setActivePriceBand(isActive ? null : band);
    setFilters(prev => ({ ...prev, minPrice: isActive ? '' : band.min, maxPrice: isActive ? '' : band.max }));
    setCurrentPage(1);
    setTimeout(fetchVehicles, 0);
  };

  const handleTrending = (term) => {
    setFilters(prev => ({ ...prev, search: term }));
    setCurrentPage(1);
    setTimeout(fetchVehicles, 0);
  };

  const handleNearby = async ({ lat, lng }) => {
    setLoading(true);
    try {
      const { data } = await getNearbyVehicles({ lat, lng, radius: 50 });
      setVehicles(data.data || []);
      setTotal(data.count || 0);
      setTotalPages(1);
    } catch (err) {
      console.error('[AutoTrust] Nearby fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* OLX-style Trending Searches */}
      <div className="mb-4 flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex items-center gap-1 text-orange-500 shrink-0">
          <FireIcon className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wide">Trending</span>
        </div>
        {TRENDING_SEARCHES.map(term => (
          <button
            key={term}
            onClick={() => handleTrending(term)}
            className={`shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full border transition ${
              filters.search === term
                ? 'bg-accent text-white border-accent'
                : 'bg-white text-gray-700 border-gray-200 hover:border-accent hover:text-accent'
            }`}
          >
            {term}
          </button>
        ))}
      </div>

      {/* OLX-style Price Bands */}
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="text-xs font-semibold text-gray-500 shrink-0">Budget:</span>
        {PRICE_BANDS.map(band => (
          <button
            key={band.label}
            onClick={() => handlePriceBand(band)}
            className={`shrink-0 px-4 py-1.5 text-xs font-bold rounded-full border-2 transition ${
              activePriceBand?.label === band.label
                ? 'bg-blue-600 text-white border-blue-600 shadow'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            }`}
          >
            {band.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse Vehicles</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {loading ? 'Searching...' : `${total.toLocaleString('en-IN')} vehicles found`}
          </p>
        </div>
        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition ${viewMode === 'grid' ? 'bg-white shadow text-accent' : 'text-gray-500 hover:text-gray-900'}`}
            title="Grid View"
          >
            <Squares2X2Icon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition ${viewMode === 'list' ? 'bg-white shadow text-accent' : 'text-gray-500 hover:text-gray-900'}`}
            title="List View"
          >
            <ListBulletIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onApply={handleApply}
          onReset={handleReset}
          onNearby={handleNearby}
        />

        <div className="flex-1">
          {loading ? (
            <Loader type="card" count={6} />
          ) : vehicles.length > 0 ? (
            <>
              {/* OLX list view */}
              {viewMode === 'list' ? (
                <div className="flex flex-col gap-4">
                  {vehicles.map((v, idx) => (
                    <>
                      <ListingCard key={v._id} vehicle={v} listView={true} />
                      {(idx + 1) % 6 === 0 && (
                        <div key={`banner-${idx}`} className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                          <div>
                            <p className="text-white text-xs font-bold uppercase tracking-widest mb-1 opacity-80">Looking to upgrade?</p>
                            <h3 className="text-white font-extrabold text-lg">Get Instant Cash Valuation</h3>
                            <p className="text-blue-100 text-sm mt-1">Free & No obligation. 2 minutes.</p>
                          </div>
                          <div className="w-full sm:w-auto mt-2 sm:mt-0">
                            <button onClick={() => setIsValuationOpen(true)} className="w-full shrink-0 bg-white text-blue-700 font-bold px-5 py-3 rounded-xl hover:bg-blue-50 transition shadow text-sm">Get Free Quote →</button>
                          </div>
                        </div>
                      )}
                    </>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {vehicles.map((v, idx) => (
                    <>
                      <ListingCard key={v._id} vehicle={v} />
                      {/* Inject Valuation Banner after every 6th card */}
                      {(idx + 1) % 6 === 0 && (
                        <div key={`banner-${idx}`} className="col-span-full bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg my-2">
                          <div>
                            <p className="text-white text-xs font-bold uppercase tracking-widest mb-1 opacity-80">Looking to upgrade?</p>
                            <h3 className="text-white font-extrabold text-xl">Get Instant Cash Valuation</h3>
                            <p className="text-blue-100 text-sm mt-1">Get the best price for your old car in 2 minutes. Free & No obligation.</p>
                          </div>
                          <div className="w-full sm:w-auto mt-2 sm:mt-0">
                            <button onClick={() => setIsValuationOpen(true)} className="w-full shrink-0 bg-white text-blue-700 font-bold px-6 py-3.5 rounded-xl hover:bg-blue-50 transition shadow text-sm">Get Free Quote →</button>
                          </div>
                        </div>
                      )}
                    </>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => p - 1)}
                    className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 transition"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      onClick={() => setCurrentPage(p)}
                      className={`w-10 h-10 text-sm font-bold rounded-lg transition ${
                        p === currentPage ? 'bg-accent text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => p + 1)}
                    className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
              <p className="text-6xl mb-4 grayscale opacity-50">🚗</p>
              <h2 className="text-xl font-bold text-gray-900">No car available</h2>
              <p className="text-sm text-gray-500 mt-2 max-w-xs mx-auto">
                We couldn't find any vehicles matching these filters. Try adjusting your search criteria.
              </p>
              <button 
                onClick={handleReset}
                className="mt-6 text-sm font-bold text-accent hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
      
      <InstantValuationModal 
        isOpen={isValuationOpen} 
        onClose={() => setIsValuationOpen(false)} 
      />
    </main>
  );
};

export default Browse;
