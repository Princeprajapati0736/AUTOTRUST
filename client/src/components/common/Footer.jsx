import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

/**
 * Footer component mimicking Cars24 structure.
 */
const Footer = () => {
  const handleComingSoon = () => {
    toast('This feature is coming soon!', { icon: '🚀' });
  };

  return (
    <footer className="bg-[#0B0F19] text-gray-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Top Grid: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-20">
          
          {/* AutoTrust World */}
          <div className="col-span-2">
            <h3 className="text-white font-extrabold mb-6 uppercase text-[10px] tracking-[0.2em]">AutoTrust World</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-[13px] font-medium">
              <li><Link to="/about" className="hover:text-amber-400 transition">About Us</Link></li>
              <li><Link to="/team" className="hover:text-amber-400 transition" onClick={handleComingSoon}>The Team</Link></li>
              <li><Link to="/inspection" className="hover:text-amber-400 transition">151 Check Points</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition">Contact Us</Link></li>
              <li><Link to="/careers" className="hover:text-amber-400 transition">Career</Link></li>
              <li><Link to="/realty" className="hover:text-amber-400 transition" onClick={handleComingSoon}>AutoTrust Realty</Link></li>
              <li><Link to="/wallpapers" className="hover:text-amber-400 transition" onClick={handleComingSoon}>Wallpapers</Link></li>
              <li><Link to="/squad" className="hover:text-amber-400 transition" onClick={handleComingSoon}>Squad</Link></li>
            </ul>
          </div>

          {/* General */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-white font-extrabold mb-6 uppercase text-[10px] tracking-[0.2em]">General</h3>
            <ul className="space-y-3 text-[13px] font-medium">
              <li><Link to="/faq" className="hover:text-amber-400 transition">FAQs</Link></li>
              <li><Link to="/blogs" className="hover:text-amber-400 transition" onClick={handleComingSoon}>Blogs</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition">Workshop</Link></li>
              <li><Link to="/showrooms" className="hover:text-amber-400 transition">Showrooms</Link></li>
              <li><Link to="/finance" className="hover:text-amber-400 transition">Car Insurance</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-white font-extrabold mb-6 uppercase text-[10px] tracking-[0.2em]">Connect</h3>
            <ul className="space-y-3 text-[13px] font-medium">
              <li><a href="tel:9999999983" className="hover:text-amber-400 transition">Buy Support</a></li>
              <li><a href="tel:9999999915" className="hover:text-amber-400 transition">Sell Support</a></li>
              <li><a href="tel:8999999627" className="hover:text-amber-400 transition">Detailing & Mods</a></li>
              <li><a href="tel:8999999205" className="hover:text-amber-400 transition">Servicing</a></li>
            </ul>
          </div>

          {/* App / Social */}
          <div className="col-span-2">
            <h3 className="text-white font-extrabold mb-6 uppercase text-[10px] tracking-[0.2em]">Luxury Experience</h3>
            <p className="text-xs leading-relaxed mb-6">
              Download the AutoTrust App for a fascinating 3D journey and instant supercar valuation.
            </p>
            <div className="flex flex-col gap-3">
              <button onClick={handleComingSoon} className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-xl transition text-xs font-bold text-white flex items-center justify-center gap-2 uppercase tracking-widest">
                Download App
              </button>
              <div className="flex gap-4 mt-2 justify-center lg:justify-start">
                {['IG', 'FB', 'YT', 'IN'].map(social => (
                  <span key={social} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold hover:bg-amber-400 hover:text-black cursor-pointer transition">
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Showrooms Grid (Icons + Address) */}
        <div className="border-t border-white/5 pt-16 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { city: 'DEL', name: 'Gurgaon', addr: 'Sector-37, Pace City 1' },
              { city: 'BOM', name: 'Mumbai', addr: 'Andheri East, Solaris' },
              { city: 'HYD', name: 'Hyderabad', addr: 'Road-2, Banjara Hills' },
              { city: 'AMD', name: 'Ahmedabad', addr: 'Rustom Cama Marg, Old City' },
              { city: 'BLR', name: 'Bengaluru', addr: 'Residency Road, Richmond' },
            ].map(hub => (
              <div key={hub.city} className="space-y-2">
                <h4 className="text-white font-black text-xl italic tracking-tighter opacity-80">{hub.city}</h4>
                <p className="text-amber-400 font-bold text-[10px] uppercase tracking-widest">{hub.name}</p>
                <p className="text-[11px] leading-relaxed text-gray-500">{hub.addr}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" className="flex items-center group">
            <span className="text-2xl font-black text-white tracking-tighter transition group-hover:text-amber-400">AUTOTRUST</span>
            <span className="ml-1 text-2xl font-black text-amber-500 tracking-tighter italic">BBT Edition</span>
          </Link>
          
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-600">
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition">Terms of Use</Link>
            <Link to="/contact" className="hover:text-white transition">Refunds</Link>
          </div>

          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
            Copyright © {new Date().getFullYear()} AutoTrust India. Website Designed by AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
