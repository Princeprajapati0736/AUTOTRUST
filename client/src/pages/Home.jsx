import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getVehicles } from '../services/vehicleService';
import ListingCard from '../components/buyer/ListingCard';
import Loader from '../components/common/Loader';
import { MagnifyingGlassIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import InstantValuationModal from '../components/buyer/InstantValuationModal';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isValuationOpen, setIsValuationOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const [featuredRes, recentRes] = await Promise.all([
        getVehicles({ isFeatured: 'true', limit: 4 }),
        getVehicles({ sortBy: 'newest', limit: 8 })
      ]);
      setFeatured(featuredRes.data.data || []);
      setRecent(recentRes.data.data || []);
    } catch (err) {
      console.error('[AutoTrust] Home load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search) navigate(`/browse?search=${search}`);
  };

  return (
    <main className="bg-white text-black font-sans uppercase tracking-widest selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* ── RYBROOK LUXURY HERO ── */}
      <section className="relative h-[85vh] min-h-[600px] w-full bg-black overflow-hidden flex flex-col justify-between">
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Automobile" 
            className="w-full h-full object-cover opacity-70 object-center"
          />
          {/* Subtle gradient to ensure text readability */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-24 h-full flex flex-col justify-end pb-12">
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mb-12"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-white text-[10px] md:text-xs font-bold text-blue-500 mb-4 tracking-[0.3em]"
            >
              APPROVED PRE-OWNED INVENTORY
            </motion.h2>
            <motion.h1 
              variants={fadeInUp}
              className="text-white text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-4"
            >
              PERFORMANCE. <br/>
              CERTIFIED.
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-gray-400 text-sm md:text-base font-light tracking-widest max-w-lg mt-6 leading-relaxed"
            >
              EXPLORE OUR CURATED SELECTION OF METICULOUSLY INSPECTED AUTOMOBILES. EACH VEHICLE COMES WITH A COMPREHENSIVE DNA REPORT.
            </motion.p>
          </motion.div>

          {/* Structured Dealership Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white max-w-4xl w-full p-2 grid grid-cols-1 md:grid-cols-4 gap-2 shadow-2xl"
          >
            <div className="col-span-1 md:col-span-2 relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="SEARCH MAKE, MODEL, OR ID"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full h-14 pl-12 pr-4 bg-gray-50 border border-gray-200 text-xs font-bold text-black placeholder:text-gray-400 focus:border-blue-600 outline-none transition-colors"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
              />
            </div>
            <div className="col-span-1">
              <Link to="/browse" className="w-full h-14 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-500 hover:text-black hover:border-black flex items-center justify-between px-4 transition-colors">
                ADVANCED SEARCH
                <span>+</span>
              </Link>
            </div>
            <div className="col-span-1">
              <button onClick={handleSearch} className="w-full h-14 bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                VIEW VEHICLES
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── DEALERSHIP PROMISE (Editorial Strip) ── */}
      <section className="border-b border-gray-200">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-x md:divide-y-0 divide-gray-200"
        >
          {[
            { tag: '01', title: '154-POINT INSPECTION', subtitle: 'RIGOROUS QUALITY STANDARDS' },
            { tag: '02', title: '12-MONTH WARRANTY', subtitle: 'COMPLETE PEACE OF MIND' },
            { tag: '03', title: 'DNA HEALTH REPORT', subtitle: 'FULL COMPONENT TRANSPARENCY' }
          ].map((item) => (
            <motion.div variants={fadeInUp} key={item.tag} className="p-10 hover:bg-gray-50 transition-colors">
              <span className="text-gray-300 font-light text-2xl">{item.tag}</span>
              <h3 className="text-black font-bold text-sm mt-8 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-[10px]">{item.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>


      {/* ── SHOWCASE GRID (Rybrook Style) ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.8 }} variants={fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-black pb-4"
          >
            <div>
              <h2 className="text-3xl lg:text-5xl font-black text-black tracking-tighter">FEATURED STOCK</h2>
              <p className="text-gray-500 text-xs mt-2">HANDPICKED EXAMPLES OF AUTOMOTIVE EXCELLENCE.</p>
            </div>
            <Link to="/browse?isFeatured=true" className="text-xs font-bold text-black border-b-2 border-black hover:text-blue-600 hover:border-blue-600 pb-1 transition-colors flex items-center gap-2">
              VIEW ALL FEATURED <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>
          
          {loading ? (
            <Loader type="card" count={4} />
          ) : featured.length > 0 ? (
            <motion.div 
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
            >
              {featured.map(v => (
                <motion.div variants={fadeInUp} key={v._id} className="group h-full">
                  <ListingCard vehicle={v} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="w-full py-20 border border-gray-200 text-center bg-gray-50">
              <p className="text-xs font-bold text-gray-500">INVENTORY UPDATING. PLEASE CHECK BACK.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── GET INSTANT CASH VALUATION BANNER ── */}
      <section className="bg-white py-12 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="max-w-[1400px] mx-auto px-6"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700/90 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            {/* Subtle light effect inside banner */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            
            <div className="text-white space-y-2 flex-1 relative z-10">
              <h4 className="text-[10px] md:text-xs font-bold tracking-widest text-blue-200">LOOKING TO UPGRADE?</h4>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight capitalize">Get Instant Cash Valuation</h2>
              <p className="text-sm md:text-base text-blue-100 font-medium capitalize pt-1">
                Get the best price for your old car in 2 minutes. Free & No obligation.
              </p>
            </div>
            <div className="shrink-0 w-full md:w-auto relative z-10">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsValuationOpen(true)}
                className="w-full bg-white text-blue-700 shadow-xl transition-colors px-8 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 capitalize"
              >
                Get Free Quote <span className="font-normal">→</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── NEW ARRIVALS (Structured Grid) ── */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.8 }} variants={fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-gray-800 pb-4"
          >
            <div>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tighter">LATEST ARRIVALS</h2>
              <p className="text-gray-500 text-xs mt-2">RECENTLY CLEARED PRE-DELIVERY INSPECTION.</p>
            </div>
            <Link to="/browse?sortBy=newest" className="text-xs font-bold text-white border-b border-white hover:text-blue-500 hover:border-blue-500 pb-1 transition-colors">
              VIEW ENTIRE STOCK
            </Link>
          </motion.div>
          
          {loading ? (
            <Loader type="card" count={4} />
          ) : recent.length > 0 ? (
            <motion.div 
              variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {recent.map(v => (
                <motion.div variants={fadeInUp} key={v._id} className="group border border-gray-800 p-2 hover:border-blue-600 transition-colors bg-gray-900/50 h-full">
                  <ListingCard vehicle={v} darkTheme={true} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-gray-500 text-xs">NO RECENT INVENTORY FOUND.</p>
          )}
        </div>
      </section>

      <InstantValuationModal 
        isOpen={isValuationOpen} 
        onClose={() => setIsValuationOpen(false)} 
      />
    </main>
  );
};

export default Home;
