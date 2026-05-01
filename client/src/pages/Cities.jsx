import { CITY_HUBS } from '../utils/constants';
import CitySection from '../components/common/CitySection';

const CitiesPage = () => {
  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#0B0F19] text-white py-24 px-4 relative overflow-hidden">
        {/* Animated Background Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="inline-block bg-white/10 text-amber-400 text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.3em] mb-6 border border-white/10">
            PAN INDIA PRESENCE
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6">
            CHOOSE YOUR <span className="text-amber-400">CITY.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            From the streets of Delhi to the vibe of Mumbai, find your dream 
            supercar in your preferred city. 100% precision inspected everywhere.
          </p>
        </div>
      </section>

      {/* City Quick Navigation */}
      <div className="sticky top-[72px] z-20 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-center gap-4 overflow-x-auto no-scrollbar">
          {CITY_HUBS.map(hub => (
            <a 
              key={hub.code}
              href={`#city-${hub.code}`}
              className="group shrink-0 px-6 py-2 rounded-full bg-gray-50 border border-gray-200 hover:border-black hover:bg-black transition-all duration-300"
            >
              <span className="text-xs font-bold text-gray-500 group-hover:text-amber-400 uppercase tracking-widest leading-none">
                {hub.code} <span className="mx-1 text-gray-300 group-hover:text-white/20">—</span> {hub.city}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* City Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {CITY_HUBS.map(hub => (
          <CitySection 
            key={hub.code}
            cityCode={hub.code}
            cityName={hub.city}
            accent={hub.accent}
          />
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="bg-gray-50 py-20 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold text-black mb-4">Wider Search?</h2>
          <p className="text-gray-500 mb-8">Not finding what you need in your city? We offer home delivery across 100+ cities in India.</p>
          <a 
            href="/browse" 
            className="inline-block bg-black text-white font-bold px-10 py-4 rounded-2xl hover:bg-gray-800 transition shadow-xl"
          >
            Explore All Listings →
          </a>
        </div>
      </section>
    </main>
  );
};

export default CitiesPage;
