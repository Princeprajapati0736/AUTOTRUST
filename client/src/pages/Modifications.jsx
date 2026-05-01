import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AVAILABLE_CARS = [
  {
    id: 'gt3rs',
    name: "Porsche 911 GT3 RS",
    shortName: "GT3 RS",
    hp: 518,
    torque: 346,
    weight: 1450,
    zeroToHundred: 3.2,
    price: 35000000,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'huracan',
    name: "Lamborghini Huracán EVO",
    shortName: "HURACÁN",
    hp: 631,
    torque: 600,
    weight: 1422,
    zeroToHundred: 2.9,
    price: 40000000,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'mclaren',
    name: "McLaren 720S",
    shortName: "720S",
    hp: 710,
    torque: 770,
    weight: 1419,
    zeroToHundred: 2.8,
    price: 45000000,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'ferrari',
    name: "Ferrari F8 Tributo",
    shortName: "F8 TRIBUTO",
    hp: 710,
    torque: 770,
    weight: 1435,
    zeroToHundred: 2.9,
    price: 42000000,
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'gtr',
    name: "Nissan GT-R R35 Nismo",
    shortName: "GT-R NISMO",
    hp: 600,
    torque: 652,
    weight: 1725,
    zeroToHundred: 2.5,
    price: 25000000,
    image: "https://images.unsplash.com/photo-1566274360936-692e1391b0fb?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'supra',
    name: "Toyota GR Supra MK5",
    shortName: "GR SUPRA",
    hp: 382,
    torque: 500,
    weight: 1540,
    zeroToHundred: 3.9,
    price: 8500000,
    image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'amggt',
    name: "Mercedes-AMG GT Black Series",
    shortName: "AMG GT BS",
    hp: 720,
    torque: 800,
    weight: 1640,
    zeroToHundred: 3.1,
    price: 55000000,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'r8',
    name: "Audi R8 V10 Performance",
    shortName: "R8 V10+",
    hp: 612,
    torque: 580,
    weight: 1695,
    zeroToHundred: 3.1,
    price: 28000000,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'bmwm4',
    name: "BMW M4 Competition",
    shortName: "M4 CSL",
    hp: 503,
    torque: 650,
    weight: 1625,
    zeroToHundred: 3.4,
    price: 14500000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'corvette',
    name: "Chevrolet Corvette C8 Z06",
    shortName: "C8 Z06",
    hp: 670,
    torque: 623,
    weight: 1560,
    zeroToHundred: 2.6,
    price: 18000000,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'chiron',
    name: "Bugatti Chiron Sport",
    shortName: "CHIRON",
    hp: 1500,
    torque: 1600,
    weight: 1995,
    zeroToHundred: 2.4,
    price: 250000000,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1920&q=80"
  },
  {
    id: 'astonmartin',
    name: "Aston Martin DBS Superleggera",
    shortName: "DBS",
    hp: 715,
    torque: 900,
    weight: 1693,
    zeroToHundred: 3.4,
    price: 48000000,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1920&q=80"
  }
];

const MOD_CATEGORIES = [
  { id: 'performance', label: 'PERFORMANCE' },
  { id: 'exhaust', label: 'EXHAUST' },
  { id: 'aero', label: 'AERO' },
  { id: 'wheels', label: 'WHEELS & TIRES' },
  { id: 'brakes', label: 'BRAKES' },
  { id: 'suspension', label: 'SUSPENSION' },
  { id: 'interior', label: 'INTERIOR' },
  { id: 'engine', label: 'ENGINE INTERNALS' },
];

const MODIFICATIONS = {
  performance: [
    { id: 'ecu1', name: 'Stage 1 ECU Tune', hp: 45, torque: 50, weight: 0, price: 100000, desc: 'Optimized fuel mapping, ignition timing & boost pressure for reliable daily gains' },
    { id: 'ecu2', name: 'Stage 2 ECU Tune', hp: 85, torque: 95, weight: 0, price: 185000, desc: 'Aggressive fuel & ignition maps with decat support — requires aftermarket exhaust' },
    { id: 'turbo', name: 'Twin Turbo Conversion', hp: 210, torque: 180, weight: 25, price: 1500000, desc: 'Complete Garrett GTX forced induction kit with intercooler, piping & wastegate' },
    { id: 'intake', name: 'Carbon Fiber Intake', hp: 12, torque: 8, weight: -2, price: 150000, desc: 'Eventuri-style high-flow carbon airbox with velocity stack for maximum airflow' },
    { id: 'supercharger', name: 'Centrifugal Supercharger', hp: 155, torque: 130, weight: 18, price: 950000, desc: 'Vortech V-3 Si centrifugal supercharger kit with air-to-air intercooler system' },
    { id: 'nos', name: 'NOS Wet Shot Kit (100hp)', hp: 100, torque: 90, weight: 12, price: 85000, desc: 'Nitrous Express wet-shot system with progressive controller & 10lb bottle' }
  ],
  exhaust: [
    { id: 'titanium', name: 'Titanium Catback System', hp: 18, torque: 15, weight: -12, price: 375000, desc: 'Full titanium valvetronic exhaust with active butterfly valves & remote control' },
    { id: 'headers', name: 'Inconel Race Headers', hp: 25, torque: 20, weight: -5, price: 260000, desc: 'Equal-length Inconel 625 headers with ceramic coating — rated to 1100°C' },
    { id: 'downpipe', name: 'High-Flow Downpipe', hp: 15, torque: 22, weight: -4, price: 120000, desc: '3.5" stainless steel downpipe with 200-cell sport cat for improved flow' },
    { id: 'muffler', name: 'Straight-Through Muffler Delete', hp: 8, torque: 5, weight: -8, price: 45000, desc: 'Full resonator & muffler delete with titanium tips — raw motorsport sound' }
  ],
  aero: [
    { id: 'wing', name: 'Swan Neck GT Wing', hp: 0, torque: 0, weight: 8, price: 460000, desc: 'Dry carbon fiber GT wing with aluminium swan-neck mounts — 180kg downforce @ 250kph' },
    { id: 'splitter', name: 'Front Aero Splitter', hp: 0, torque: 0, weight: 3, price: 175000, desc: 'Exposed carbon fiber front splitter with adjustable dive planes & gurney flap' },
    { id: 'diffuser', name: 'Rear Diffuser Kit', hp: 0, torque: 0, weight: 5, price: 320000, desc: '7-fin carbon fiber rear diffuser with integrated tow hook — reduces rear lift by 40%' },
    { id: 'canards', name: 'Front Canard Set', hp: 0, torque: 0, weight: 1, price: 85000, desc: 'Pair of adjustable carbon canards for front-end downforce tuning' },
    { id: 'widebody', name: 'Widebody Fender Kit', hp: 0, torque: 0, weight: 15, price: 750000, desc: 'Full FRP widebody conversion — +50mm per side with riveted overfenders & ducting' }
  ],
  wheels: [
    { id: 'magnesium', name: 'Forged Magnesium Wheels', hp: 0, torque: 0, weight: -18, price: 1200000, desc: 'BBS RI-A magnesium forged monoblock — 19x9.5 front / 19x11 rear' },
    { id: 'cup2', name: 'Michelin Pilot Sport Cup 2 R', hp: 0, torque: 0, weight: 0, price: 200000, desc: 'Semi-slick compound track tires with road-legal tread — 265/35 & 325/30' },
    { id: 'carbon_wheels', name: 'Carbon Fiber Barrel Wheels', hp: 0, torque: 0, weight: -24, price: 2800000, desc: 'Full carbon fiber barrels with titanium spokes — 40% lighter than forged aluminium' },
    { id: 'slicks', name: 'Pirelli P Zero Trofeo RS', hp: 0, torque: 0, weight: -2, price: 280000, desc: 'Track-focused semi-slick tires with asymmetric tread for maximum dry grip' },
    { id: 'spacers', name: 'Wheel Spacer Kit + Extended Studs', hp: 0, torque: 0, weight: 2, price: 35000, desc: 'Hubcentric 15mm front / 20mm rear spacers with ARP extended wheel studs' }
  ],
  brakes: [
    { id: 'ccbrakes', name: 'Carbon Ceramic Brake Kit', hp: 0, torque: 0, weight: -22, price: 1800000, desc: 'Brembo CCM-R 6-piston front / 4-piston rear with 410mm & 380mm rotors' },
    { id: 'pads', name: 'Racing Brake Pads (Pagid RSL)', hp: 0, torque: 0, weight: 0, price: 95000, desc: 'Endurance-grade sintered compound pads — operating range 200°C to 800°C' },
    { id: 'lines', name: 'Stainless Steel Brake Lines', hp: 0, torque: 0, weight: 0, price: 25000, desc: 'Braided stainless steel lines eliminating flex for consistent pedal feel' },
    { id: 'bigbrake', name: '6-Piston Big Brake Upgrade', hp: 0, torque: 0, weight: -8, price: 650000, desc: 'AP Racing 6-piston calipers with 390mm 2-piece floating rotors — bolt-on kit' }
  ],
  suspension: [
    { id: 'coilovers', name: 'Öhlins TTX 3-Way Coilovers', hp: 0, torque: 0, weight: -4, price: 850000, desc: '36-click compression / 36-click rebound / ride height adjustable — track-proven' },
    { id: 'swaybars', name: 'Adjustable Sway Bar Kit', hp: 0, torque: 0, weight: 2, price: 120000, desc: 'Hollow chromoly anti-roll bars with 3-position blade adjustment front & rear' },
    { id: 'arms', name: 'Spherical Bearing Control Arms', hp: 0, torque: 0, weight: -3, price: 280000, desc: 'Billet aluminium upper & lower arms with spherical bearings — zero compliance' },
    { id: 'airride', name: 'Air Suspension System', hp: 0, torque: 0, weight: 15, price: 400000, desc: 'Air Lift Performance 3P digital management system with adjustable ride height' },
    { id: 'rollcage', name: 'FIA Roll Cage (Bolt-In)', hp: 0, torque: 0, weight: 35, price: 350000, desc: 'T45 specification bolt-in roll cage with door bars & harness mounts — FIA compliant' }
  ],
  interior: [
    { id: 'buckets', name: 'Carbon Bucket Seats', hp: 0, torque: 0, weight: -18, price: 750000, desc: 'Recaro Podium CF seats with Alcantara trim — FIA homologated, saves 18kg per pair' },
    { id: 'harness', name: '6-Point Racing Harness', hp: 0, torque: 0, weight: 2, price: 65000, desc: 'Schroth Clubman 6-point harness with HANS-compatible shoulder straps' },
    { id: 'steeringwheel', name: 'Carbon Steering Wheel', hp: 0, torque: 0, weight: -1, price: 185000, desc: 'Forged carbon flat-bottom wheel with Alcantara grip & integrated shift lights' },
    { id: 'cage_padding', name: 'Alcantara Interior Retrim', hp: 0, torque: 0, weight: -5, price: 420000, desc: 'Full interior retrim in black Alcantara with contrast stitching & laser-etched logo' },
    { id: 'display', name: 'Digital Racing Dashboard', hp: 0, torque: 0, weight: -2, price: 310000, desc: 'AiM MXS 1.3 TFT display with GPS data logger, shifting lights & CAN integration' }
  ],
  engine: [
    { id: 'pistons', name: 'Forged Pistons & Rods', hp: 0, torque: 0, weight: -3, price: 520000, desc: 'Mahle forged pistons with Carrillo H-beam rods — rated to 10,000 RPM & 40psi boost' },
    { id: 'cams', name: 'Performance Camshaft Kit', hp: 35, torque: 25, weight: 0, price: 380000, desc: 'CNC-ground billet camshafts with aggressive lift & duration profiles + valve springs' },
    { id: 'headwork', name: 'CNC Ported Cylinder Heads', hp: 50, torque: 30, weight: 0, price: 680000, desc: '5-axis CNC ported & polished heads with oversized valves and hand-blended chambers' },
    { id: 'flywheel', name: 'Lightweight Flywheel', hp: 0, torque: 0, weight: -5, price: 145000, desc: 'Chromoly single-mass flywheel — 50% lighter for faster revs and sharper throttle response' },
    { id: 'oilcooler', name: 'Motorsport Oil Cooler Kit', hp: 0, torque: 0, weight: 4, price: 165000, desc: 'Setrab 25-row oil cooler with braided lines, thermostat & ducted airflow shroud' }
  ]
};

const Modifications = () => {
  const [activeCategory, setActiveCategory] = useState('performance');
  const [selectedMods, setSelectedMods] = useState([]);
  const [selectedCarId, setSelectedCarId] = useState('gt3rs');

  const selectedCar = useMemo(() => AVAILABLE_CARS.find(c => c.id === selectedCarId) || AVAILABLE_CARS[0], [selectedCarId]);

  // Calculate dynamic stats
  const currentStats = useMemo(() => {
    let stats = { ...selectedCar };
    selectedMods.forEach(modId => {
      // Find the mod
      let mod = null;
      Object.values(MODIFICATIONS).forEach(categoryMods => {
        const found = categoryMods.find(m => m.id === modId);
        if (found) mod = found;
      });

      if (mod) {
        stats.hp += mod.hp;
        stats.torque += mod.torque;
        stats.weight += mod.weight;
        stats.price += mod.price;
      }
    });

    // Roughly calculate new 0-100 time based on power/weight ratio improvements
    // Extremely simplistic mockup math for UI purposes
    const powerToWeightRatio = stats.hp / stats.weight;
    const baseRatio = selectedCar.hp / selectedCar.weight;
    const ratioImprovement = powerToWeightRatio / baseRatio;
    
    // Diminishing returns on 0-100 times
    stats.zeroToHundred = Math.max(1.9, selectedCar.zeroToHundred / Math.pow(ratioImprovement, 0.4)).toFixed(1);

    return stats;
  }, [selectedMods, selectedCar]);

  const toggleMod = (modId) => {
    setSelectedMods(prev => 
      prev.includes(modId) 
        ? prev.filter(id => id !== modId)
        : [...prev, modId]
    );
  };

  const currentCategoryMods = MODIFICATIONS[activeCategory] || [];

  return (
    <main className="h-screen w-full overflow-hidden bg-[#0A0A0C] text-white font-sans relative">
      
      {/* FULL SCREEN BACKGROUND IMAGE */}
      <AnimatePresence mode="wait">
        <motion.img 
          key={selectedCar.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          src={selectedCar.image} 
          alt={selectedCar.name} 
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
      </AnimatePresence>
      
      {/* VIGNETTE OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90 pointer-events-none z-10" />

      {/* TOP HEADER */}
      <div className="absolute top-0 left-0 w-full p-6 md:p-10 z-20 flex flex-col md:flex-row justify-between items-start pointer-events-none">
        <div>
          <h4 className="text-[10px] tracking-[0.4em] text-blue-500 font-bold mb-2">TMRW TUNING STUDIO</h4>
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase drop-shadow-2xl">{selectedCar.name}</h1>
        </div>
        <div className="mt-4 md:mt-0 text-left md:text-right flex gap-8 md:block pointer-events-auto">
          <div className="mb-2">
            <h4 className="text-[10px] tracking-[0.3em] text-gray-400 mb-1">TOTAL BUILD COST</h4>
            <p className="text-2xl md:text-3xl font-light font-mono text-white mb-4">₹{currentStats.price.toLocaleString('en-IN')}</p>
            <a 
              href="http://localhost:5174/studio" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold tracking-widest rounded-sm transition-colors shadow-lg shadow-blue-600/20"
            >
              ENTER 3D STUDIO
            </a>
          </div>
        </div>
      </div>

      {/* TELEMETRY PANEL - FLOATING on Right Side */}
      <div className="absolute top-1/4 right-6 md:right-10 z-20 hidden md:flex flex-col gap-6 bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl pointer-events-none shadow-2xl">
        <div className="flex flex-col">
          <span className="text-[9px] text-gray-400 tracking-widest font-bold mb-1">HORSEPOWER</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black">{currentStats.hp}</span>
            <span className="text-blue-500 font-bold text-xs">HP</span>
          </div>
          {currentStats.hp - selectedCar.hp > 0 && <span className="text-[10px] text-green-400 font-bold tracking-wider">+{currentStats.hp - selectedCar.hp}</span>}
        </div>
        <div className="w-full h-[1px] bg-white/10" />
        <div className="flex flex-col">
          <span className="text-[9px] text-gray-400 tracking-widest font-bold mb-1">TORQUE</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black">{currentStats.torque}</span>
            <span className="text-blue-500 font-bold text-xs">NM</span>
          </div>
          {currentStats.torque - selectedCar.torque > 0 && <span className="text-[10px] text-green-400 font-bold tracking-wider">+{currentStats.torque - selectedCar.torque}</span>}
        </div>
        <div className="w-full h-[1px] bg-white/10" />
        <div className="flex flex-col">
          <span className="text-[9px] text-gray-400 tracking-widest font-bold mb-1">0-100 KM/H</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black">{currentStats.zeroToHundred}</span>
            <span className="text-blue-500 font-bold text-xs">S</span>
          </div>
          {selectedCar.zeroToHundred - currentStats.zeroToHundred > 0 && <span className="text-[10px] text-green-400 font-bold tracking-wider">-{ (selectedCar.zeroToHundred - currentStats.zeroToHundred).toFixed(1) }s</span>}
        </div>
        <div className="w-full h-[1px] bg-white/10" />
        <div className="flex flex-col">
          <span className="text-[9px] text-gray-400 tracking-widest font-bold mb-1">WEIGHT</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black">{currentStats.weight}</span>
            <span className="text-blue-500 font-bold text-xs">KG</span>
          </div>
          {currentStats.weight - selectedCar.weight !== 0 && <span className="text-[10px] text-[#FF4500] font-bold tracking-wider">{currentStats.weight - selectedCar.weight > 0 ? '+' : ''}{currentStats.weight - selectedCar.weight}KG</span>}
        </div>
      </div>

      {/* BOTTOM CONTROL PANEL (3DTuning Style) */}
      <div className="absolute bottom-0 left-0 w-full z-30 pt-4 pb-6 md:pb-10 px-0 bg-gradient-to-t from-[#050505] via-[#050505]/95 to-transparent">
        
        {/* Category Tabs */}
        <div className="flex justify-start md:justify-center gap-1 md:gap-4 overflow-x-auto hide-scrollbar px-6 mb-6">
          <button
            onClick={() => setActiveCategory('cars')}
            className={`whitespace-nowrap px-4 py-2 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs tracking-[0.2em] font-bold transition-all duration-300 ${
              activeCategory === 'cars' 
                ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            SELECT CAR
          </button>
          
          <div className="w-[1px] h-8 bg-white/10 mx-2 self-center hidden md:block" />

          {MOD_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-4 py-2 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs tracking-[0.2em] font-bold transition-all duration-300 ${
                activeCategory === cat.id 
                  ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Horizontal Item Carousel */}
        <div className="px-6 w-full max-w-[1800px] mx-auto min-h-[160px] md:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory"
            >
              
              {/* IF SHOWING CAR SELECTOR */}
              {activeCategory === 'cars' && AVAILABLE_CARS.map(car => (
                <button
                  key={car.id}
                  onClick={() => {
                    setSelectedCarId(car.id);
                    setSelectedMods([]); // Reset mods on car change
                  }}
                  className={`snap-center flex-shrink-0 relative overflow-hidden rounded-2xl border transition-all duration-300 w-64 h-36 md:w-72 md:h-40 group ${
                    selectedCarId === car.id
                      ? 'border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                      : 'border-white/10 hover:border-white/30 grayscale hover:grayscale-0'
                  }`}
                >
                  <img src={car.image} alt={car.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 text-left">
                    <p className="text-white font-bold tracking-tight text-sm uppercase">{car.shortName}</p>
                    <p className="text-xs text-gray-300 font-mono mt-1">₹{car.price.toLocaleString('en-IN')}</p>
                  </div>
                  {selectedCarId === car.id && (
                    <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center shadow-[0_0_10px_rgba(37,99,235,0.8)]">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  )}
                </button>
              ))}

              {/* IF SHOWING MODIFICATIONS */}
              {activeCategory !== 'cars' && (currentCategoryMods.length > 0 ? currentCategoryMods.map(mod => {
                const isSelected = selectedMods.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    onClick={() => toggleMod(mod.id)}
                    className={`snap-center flex flex-col justify-between flex-shrink-0 text-left relative overflow-hidden p-5 rounded-2xl border transition-all duration-300 w-64 md:w-72 h-36 md:h-40 ${
                      isSelected 
                        ? 'bg-white border-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                        : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10 text-white backdrop-blur-md'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm md:text-md font-bold tracking-tight leading-tight line-clamp-2 pr-4">{mod.name}</h4>
                        <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center border text-[10px] ${
                          isSelected ? 'bg-black border-black text-white' : 'border-gray-500 text-transparent'
                        }`}>
                          ✓
                        </div>
                      </div>
                      <p className={`text-[10px] leading-snug line-clamp-2 ${isSelected ? 'text-gray-700' : 'text-gray-400'}`}>{mod.desc}</p>
                    </div>

                    <div className="flex justify-between items-end w-full">
                      <div className="flex flex-col gap-1">
                        {mod.hp !== 0 && <span className={`text-[9px] font-bold tracking-widest ${isSelected ? 'text-green-600' : 'text-green-400'}`}> {mod.hp > 0 ? '+' : ''}{mod.hp} HP </span>}
                        {mod.weight !== 0 && <span className={`text-[9px] font-bold tracking-widest ${isSelected ? 'text-red-600' : 'text-[#FF4500]'}`}> {mod.weight > 0 ? '+' : ''}{mod.weight} KG </span>}
                      </div>
                      <p className={`font-mono text-xs md:text-sm font-bold ${isSelected ? 'text-black' : 'text-white'}`}>
                        +₹{mod.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </button>
                )
              }) : (
                <div className="w-full flex items-center justify-center h-36 border border-dashed border-white/10 rounded-2xl">
                  <p className="text-gray-500 tracking-widest text-xs">NO UPGRADES AVAILABLE</p>
                </div>
              ))}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
};

export default Modifications;
