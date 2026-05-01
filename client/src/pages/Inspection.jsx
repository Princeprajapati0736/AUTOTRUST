/**
 * 151-Point Inspection Checklist page – inspired by BigBoyToyz "151 Check Points".
 * Builds buyer trust by showing the rigorous inspection AutoTrust cars go through.
 */

const categories = [
  {
    icon: '🔩',
    title: 'Engine & Transmission',
    points: [
      'Engine oil level & quality', 'Coolant level & condition', 'Engine mounts check',
      'Timing belt / chain condition', 'Gearbox smoothness', 'Clutch engagement',
      'Turbocharger (if applicable)', 'Air filter condition', 'Fuel injectors',
      'Throttle body check', 'Engine leaks scan', 'Auto transmission fluid',
      'Differential check', 'Drive shaft & CV joints', 'Turbo boost pressure',
    ],
  },
  {
    icon: '🛞',
    title: 'Tyres, Wheels & Brakes',
    points: [
      'Tyre tread depth (all 4)', 'Tyre sidewall cracks', 'Wheel alignment',
      'Wheel balancing', 'Spare tyre condition', 'Brake pad thickness',
      'Brake disc / rotor condition', 'Brake fluid level', 'Handbrake effectiveness',
      'ABS sensor test', 'Caliper condition', 'Brake hose inspection',
      'Alloy wheel damage', 'Wheel hub bearings', 'Lug nut torque',
    ],
  },
  {
    icon: '💡',
    title: 'Electricals & Lights',
    points: [
      'Battery health & voltage', 'Alternator output', 'Headlights (high/low)', 'Tail lights',
      'Indicator lights', 'Reverse lights', 'Fog lights', 'Hazard warning lights',
      'Instrument cluster', 'Central locking', 'Power windows (all)', 'Horn check',
      'Wiper motor & blades', 'Starter motor', 'Fuse box inspection',
    ],
  },
  {
    icon: '❄️',
    title: 'HVAC & Comfort',
    points: [
      'AC cooling performance', 'AC compressor check', 'Blower motor all speeds',
      'Heater performance', 'Cabin air filter', 'In-car infotainment system',
      'All seat adjustments', 'Sunroof / moonroof operation', 'Rear AC (if applicable)',
      'Cabin insulation check', 'Defogger rear windscreen', 'Mirror adjustment motors',
    ],
  },
  {
    icon: '🚗',
    title: 'Body & Exterior',
    points: [
      'Paint depth measurement (all panels)', 'Rust & corrosion check', 'Panel alignment gaps',
      'Bonnet alignment', 'Boot alignment', 'Door hinge condition', 'Windscreen cracks',
      'Quarter glass condition', 'Side mirrors', 'Bumper integrity', 'Under-body inspection',
      'Chassis number verification', 'Stone chips & dents survey', 'Repaint detection scan',
    ],
  },
  {
    icon: '🪑',
    title: 'Interior & Safety',
    points: [
      'Seat upholstery condition', 'Seat belt operation (all)', 'Airbag warning lamp',
      'Dashboard trim condition', 'Carpet & floor mats', 'Glove box function',
      'ADAS features test (if equipped)', 'Parking sensors', 'Reverse camera',
      'Cruise control', 'Traction control', 'ESC / stability control',
    ],
  },
  {
    icon: '📄',
    title: 'Documents & Legal',
    points: [
      'Registration Certificate (RC) authenticity', 'Insurance validity', 'PUC validity',
      'Road tax clearance', 'NOC from financier (if applicable)', 'Challan check',
      'Vehicle history report', 'Service records verification', 'Ownership history',
    ],
  },
  {
    icon: '🛣️',
    title: 'Test Drive & Dynamics',
    points: [
      'Cold start behaviour', 'Idle smoothness', 'Acceleration linearity',
      'Braking distance test', 'Steering response', 'Turning radius', 'Lane stability',
      'Suspension articulation', 'Road noise level', 'Vibration analysis',
    ],
  },
];

const InspectionPage = () => {
  const totalPoints = categories.reduce((s, c) => s + c.points.length, 0);

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600')] bg-cover bg-center" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-white/10 border border-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
            AutoTrust Quality Standard
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {totalPoints}-Point Inspection ✅
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Every AutoTrust Assured car undergoes a rigorous {totalPoints}-point inspection by
            certified engineers before it reaches you. Zero compromise. Zero surprises.
          </p>
          <div className="mt-8 flex justify-center gap-6 flex-wrap">
            <div className="text-center">
              <p className="text-3xl font-extrabold">{categories.length}</p>
              <p className="text-blue-300 text-sm">Inspection Categories</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold">{totalPoints}</p>
              <p className="text-blue-300 text-sm">Total Check Points</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-extrabold">4h</p>
              <p className="text-blue-300 text-sm">Avg. Inspection Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-blue-50 border-y border-blue-100 py-5 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6">
          {[
            '🛡️ AutoTrust Certified Engineers',
            '📋 Digital Inspection Report',
            '🔬 Computerised Diagnostics',
            '📸 Photo Evidence Attached',
          ].map(b => (
            <span key={b} className="text-sm font-semibold text-blue-800">{b}</span>
          ))}
        </div>
      </div>

      {/* Checklist Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-extrabold text-gray-900">What We Check</h2>
          <p className="text-gray-500 text-sm mt-2">A complete automobile audit — nothing is overlooked.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map(cat => (
            <div key={cat.title} className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition">
              <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <h3 className="font-extrabold text-gray-900">{cat.title}</h3>
                  <p className="text-xs text-gray-400">{cat.points.length} check points</p>
                </div>
              </div>
              <div className="px-6 py-4">
                <ul className="grid grid-cols-1 gap-2">
                  {cat.points.map(p => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Report CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-center py-14 px-4">
        <h2 className="text-2xl font-extrabold mb-2">Every Assured Car Gets a Full Digital Report</h2>
        <p className="text-blue-100 text-sm mb-6">
          Download the inspection PDF, view photos, and read the engineer's notes before you buy.
        </p>
        <a href="/browse?isInspected=true" className="inline-block bg-white text-blue-700 font-extrabold px-8 py-3 rounded-xl hover:bg-blue-50 transition shadow-lg">
          🛡️ Browse Assured Cars →
        </a>
      </section>
    </main>
  );
};

export default InspectionPage;
