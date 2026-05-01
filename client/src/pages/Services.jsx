import { Link } from 'react-router-dom';

/**
 * Services Hub page – inspired by BigBoyToyz "Elevate Your Ride" section.
 * Covers: Car Servicing, Car Detailing, Modification & Upgrade.
 */
const services = [
  {
    id: 'servicing',
    icon: '🔧',
    title: 'Car Servicing',
    subtitle: 'OEM-grade maintenance by certified technicians',
    description:
      'From routine oil changes to full engine overhauls, our certified workshop keeps your car running at peak performance. We use genuine parts and follow manufacturer schedules.',
    highlights: ['Engine Diagnostics', 'Oil & Filter Change', 'Brake Service', 'AC Service', 'Tyre Rotation & Alignment', 'Battery Check'],
    cta: 'Book Service Slot',
    color: 'from-blue-600 to-blue-800',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    tag: 'Most Popular',
  },
  {
    id: 'detailing',
    icon: '✨',
    title: 'Car Detailing',
    subtitle: 'Showroom-finish detailing & protection',
    description:
      'Transform your car inside-out. Our professional detailing packages include ceramic coating, paint correction, interior deep-clean, and UV protection to keep your ride looking factory-fresh.',
    highlights: ['Ceramic Coating', 'Paint Correction', 'Interior Deep Clean', 'UV Protection', 'Anti-Rust Treatment', 'Engine Bay Cleaning'],
    cta: 'Get Detailing Quote',
    color: 'from-purple-600 to-purple-800',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    tag: 'Showroom Finish',
  },
  {
    id: 'modifications',
    icon: '⚡',
    title: 'Modification & Upgrade',
    subtitle: 'Personalise & enhance your machine',
    description:
      'Take your ride to the next level. From performance exhausts and ECU tuning to body kits, alloy upgrades and custom interiors — our modification experts build your dream spec.',
    highlights: ['ECU Remap & Tuning', 'Custom Alloy Wheels', 'Body Kit Installation', 'Exhaust Upgrade', 'Suspension Tuning', 'Interior Customisation'],
    cta: 'Explore Mods',
    color: 'from-orange-500 to-red-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    tag: 'Beast Mode',
  },
];

const ServicesPage = () => {
  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600')] bg-cover bg-center" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 border border-white/20">
            AutoTrust Workshop
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Elevate Your Ride 🏎️
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            At AutoTrust, we do everything related to cars. Professional servicing,
            luxury detailing, and bespoke modifications — all under one roof.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: '15,000+', label: 'Cars Serviced' },
            { val: '500+', label: 'Mods Completed' },
            { val: '99%', label: 'Customer Satisfaction' },
            { val: '48h', label: 'Avg. Turnaround' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-extrabold text-white">{s.val}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Service Cards */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map(svc => (
          <div key={svc.id} className={`relative rounded-2xl border ${svc.border} ${svc.bg} overflow-hidden hover:shadow-2xl transition-all duration-300 group`}>
            {/* Tag */}
            <div className={`absolute top-4 right-4 bg-gradient-to-r ${svc.color} text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide`}>
              {svc.tag}
            </div>

            <div className="p-7">
              <div className="text-5xl mb-4">{svc.icon}</div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-1">{svc.title}</h2>
              <p className={`text-xs font-semibold mb-3 bg-gradient-to-r ${svc.color} bg-clip-text text-transparent`}>{svc.subtitle}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">{svc.description}</p>

              <ul className="space-y-2 mb-6">
                {svc.highlights.map(h => (
                  <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => alert('Booking system coming soon! Call us at +91 99999 99983')}
                className={`w-full py-3 rounded-xl font-bold text-white text-sm bg-gradient-to-r ${svc.color} hover:opacity-90 transition shadow-lg`}
              >
                {svc.cta}
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 border-t border-gray-200 py-14 px-4">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2 className="text-2xl font-extrabold text-gray-900">Why AutoTrust Workshop?</h2>
          <p className="text-gray-500 mt-2 text-sm">We combine certified expertise with transparency you can trust.</p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: '🛡️', title: 'Certified Technicians', desc: 'OEM-trained experts only' },
            { icon: '📋', title: 'Transparent Pricing', desc: 'No hidden charges ever' },
            { icon: '🚗', title: 'Pick & Drop', desc: 'We come to you' },
            { icon: '📱', title: 'Live Job Updates', desc: 'Track progress real-time' },
          ].map(w => (
            <div key={w.title} className="bg-white rounded-xl p-5 border border-gray-200 text-center hover:shadow-md transition">
              <div className="text-3xl mb-2">{w.icon}</div>
              <p className="font-bold text-gray-900 text-sm">{w.title}</p>
              <p className="text-xs text-gray-500 mt-1">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Ready to book?</h2>
          <p className="text-gray-500 text-sm mb-6">Call us or visit your nearest AutoTrust hub.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+919999999983" className="bg-gray-900 text-white font-bold px-7 py-3 rounded-xl hover:bg-gray-700 transition">
              📞 Call +91 99999 99983
            </a>
            <Link to="/showrooms" className="bg-white border-2 border-gray-900 text-gray-900 font-bold px-7 py-3 rounded-xl hover:bg-gray-50 transition">
              Find Nearest Hub →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
