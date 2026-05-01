import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getVehicles } from '../../services/vehicleService';
import ListingCard from '../buyer/ListingCard';
import Loader from './Loader';

const CitySection = ({ cityCode, cityName, accent }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCityVehicles = async () => {
      try {
        const res = await getVehicles({ city: cityName, limit: 8 });
        setVehicles(res.data.data || []);
      } catch (err) {
        console.error(`[AutoTrust] Error loading cars for ${cityName}:`, err);
      } finally {
        setLoading(false);
      }
    };
    loadCityVehicles();
  }, [cityName]);

  if (!loading && vehicles.length === 0) return null;

  return (
    <section id={`city-${cityCode}`} className="py-16 border-b border-gray-100 last:border-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase block mb-2">{cityCode} COLLECTION</span>
          <h2 className="text-3xl font-extrabold text-black tracking-tighter">
            Cars in <span className="text-gray-400">{cityName}.</span>
          </h2>
        </div>
        <Link 
          to={`/browse?city=${cityName}`} 
          className="group flex items-center gap-3 text-xs font-bold text-black uppercase tracking-widest hover:text-blue-600 transition"
        >
          View All in {cityName} <span className="w-8 h-px bg-black group-hover:bg-blue-600 transition" />
        </Link>
      </div>

      {loading ? (
        <Loader type="card" count={4} />
      ) : (
        <div className="flex gap-8 overflow-x-auto pb-8 snap-x scrollbar-hide">
          {vehicles.map(v => (
            <div key={v._id} className="min-w-[300px] sm:min-w-[350px] snap-start">
              <div className="bg-white p-1 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-500">
                <ListingCard vehicle={v} />
              </div>
            </div>
          ))}
          
          {/* View More Card */}
          <Link 
            to={`/browse?city=${cityName}`}
            className={`min-w-[300px] flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${accent} text-white p-8 snap-start hover:scale-[1.02] transition-transform shadow-lg`}
          >
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl mb-4">
              🏙️
            </div>
            <h3 className="text-xl font-bold mb-2">Explore More</h3>
            <p className="text-sm text-white/80 text-center">See our entire collection available in {cityName}.</p>
          </Link>
        </div>
      )}
    </section>
  );
};

export default CitySection;
