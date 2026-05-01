/**
 * Showrooms page – inspired by BigBoyToyz multi-city hub locator.
 * Shows AutoTrust hubs across India with city codes and Google Maps links.
 */

import { CITY_HUBS as hubs } from '../utils/constants';


const ShowroomsPage = () => {
  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 px-4 text-center">
        <span className="inline-block bg-white/10 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 border border-white/20">
          Our Locations
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">AutoTrust Hubs 📍</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          Visit us at any of our premium experience centres across India.
          Test drive, inspect, and buy with full confidence.
        </p>
      </section>

      {/* City Quick Nav */}
      <div className="bg-gray-100 border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex gap-3 overflow-x-auto no-scrollbar">
          {hubs.map(h => (
            <a
              key={h.code}
              href={`#hub-${h.code}`}
              className="shrink-0 px-4 py-2 text-xs font-bold rounded-full bg-white border border-gray-200 hover:border-gray-800 hover:text-gray-900 text-gray-600 transition"
            >
              {h.code} — {h.city}
            </a>
          ))}
        </div>
      </div>

      {/* Hub Cards */}
      <section className="max-w-5xl mx-auto px-4 py-16 space-y-10">
        {hubs.map(hub => (
          <div id={`hub-${hub.code}`} key={hub.code} className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            {/* Banner */}
            <div className={`bg-gradient-to-r ${hub.accent} px-8 py-5 flex items-center justify-between`}>
              <div>
                <span className="text-white/60 text-sm font-bold uppercase tracking-widest">{hub.code}</span>
                <h2 className="text-white text-2xl font-extrabold">{hub.city}</h2>
              </div>
              <div className="flex gap-2 flex-wrap justify-end">
                {hub.tags.map(t => (
                  <span key={t} className="text-[10px] font-bold bg-white/20 text-white px-2.5 py-1 rounded-full uppercase tracking-wide">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="bg-white px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Address</p>
                <p className="text-sm text-gray-700 leading-relaxed">{hub.address}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Contact</p>
                <p className="text-sm text-gray-700">{hub.phone}</p>
                <p className="text-sm text-blue-600">{hub.email}</p>
                <p className="text-xs text-gray-500 mt-1">🕙 {hub.timings}</p>
              </div>
              <div className="flex flex-col gap-2">
                <a
                  href={hub.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-xl font-bold text-white text-sm text-center bg-gradient-to-r ${hub.accent} hover:opacity-90 transition shadow`}
                >
                  📍 Get Directions
                </a>
                <button
                  onClick={() => alert(`Booking for ${hub.city} – call ${hub.phone}`)}
                  className="w-full py-3 rounded-xl font-bold text-sm text-gray-900 bg-gray-100 hover:bg-gray-200 transition border border-gray-200"
                >
                  🗓️ Book a Visit
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Footer CTA */}
      <section className="bg-gray-900 text-white text-center py-12 px-4">
        <h2 className="text-2xl font-extrabold mb-2">Not near a hub?</h2>
        <p className="text-gray-400 text-sm mb-6">We offer Home Delivery test drives in 50+ cities across India.</p>
        <a href="/browse" className="inline-block bg-white text-gray-900 font-bold px-8 py-3 rounded-xl hover:bg-gray-100 transition">
          Browse Cars Online →
        </a>
      </section>
    </main>
  );
};

export default ShowroomsPage;
