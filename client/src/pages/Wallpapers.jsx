import { WALLPAPERS } from '../utils/wallpapers';
import { ArrowDownTrayIcon, MagnifyingGlassPlusIcon } from '@heroicons/react/24/outline';

const Wallpapers = () => {
  const handleDownload = (url, title) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/\s+/g, '_').toLowerCase()}_wallpaper.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold text-amber-500 tracking-[0.3em] uppercase block mb-3">Custom Shop</span>
          <h1 className="text-5xl font-extrabold tracking-tighter mb-4">
            AUTOTRUST <span className="text-amber-400">WALLPAPERS.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Download high-octane 4K art for your desktop and mobile. 
            Exclusive machinery, precision-captured for the true enthusiast.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WALLPAPERS.map((wp, index) => (
            <div key={index} className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 hover:border-amber-400/50 transition-all duration-500 shadow-2xl">
              {/* Image Container with Loader Placeholder */}
              <div className="aspect-[16/10] overflow-hidden bg-gray-900 flex items-center justify-center relative">
                <img 
                  src={wp.url} 
                  alt={wp.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] transition-opacity duration-700"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1594976612310-901f9a997d91?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                {/* 4K Ultra HD Badge */}
                <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white/70 z-10">
                  4K Ultra HD
                </div>
              </div>

              {/* Overlay with Actions */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <h3 className="text-xl font-bold mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{wp.title}</h3>
                
                <div className="flex gap-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <button 
                    onClick={() => window.open(wp.url, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3 rounded-xl hover:bg-white/20 transition-all text-sm font-bold uppercase tracking-widest"
                  >
                    <MagnifyingGlassPlusIcon className="w-5 h-5" />
                    Preview
                  </button>
                  <button 
                    onClick={() => handleDownload(wp.url, wp.title)}
                    className="flex-1 flex items-center justify-center gap-2 bg-amber-400 text-black px-4 py-3 rounded-xl hover:bg-amber-300 transition-all text-sm font-bold uppercase tracking-widest shadow-lg"
                  >
                    <ArrowDownTrayIcon className="w-5 h-5" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center p-12 rounded-[3rem] bg-gradient-to-b from-white/5 to-transparent border border-white/5">
          <h2 className="text-2xl font-bold mb-4 text-white/80">More art arriving daily.</h2>
          <p className="text-gray-500 text-sm mb-8">Follow us on social for behind-the-scenes captures.</p>
          <div className="flex justify-center gap-6">
            {['Instagram', 'X', 'YouTube'].map(social => (
              <button key={social} className="text-[10px] font-bold text-white/40 hover:text-amber-400 transition uppercase tracking-[0.2em]">
                {social}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Wallpapers;
