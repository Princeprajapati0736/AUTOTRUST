import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getVehicleById } from '../../services/vehicleService';
import { useAuth } from '../../context/AuthContext';
import InspectionReportView from '../../components/buyer/InspectionReportView';
import ChatBox from '../../components/buyer/ChatBox';
import Loader from '../../components/common/Loader';
import { formatCurrency, formatNumber, formatDate } from '../../utils/formatCurrency';
import { priceEstimator } from '../../utils/priceEstimator';
import toast from 'react-hot-toast';
import { ChatBubbleLeftRightIcon, CalendarIcon, EyeIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import { toggleWishlist, bookTestDrive } from '../../services/vehicleService';

/**
 * Vehicle detail page with gallery, specs, seller info, chat, and inspection report.
 */
import QRCode from 'react-qr-code';
import EmiCalculator from '../../components/vehicle/EmiCalculator';
import Vehicle360Spinner from '../../components/vehicle/Vehicle360Spinner';
import Vehicle3DViewer from '../../components/vehicle/Vehicle3DViewer';

const VehicleDetail = () => {
  const { id } = useParams();
  const { user, wishlistIds, toggleWishlistLocal } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [testDriveDate, setTestDriveDate] = useState('');
  const [testDriveType, setTestDriveType] = useState('hub'); // 'hub' or 'home'
  const [testDriveAddress, setTestDriveAddress] = useState('');
  const [viewTab, setViewTab] = useState('gallery'); // 'gallery' | '360' | '3d'
  const [specsTab, setSpecsTab] = useState('features'); // 'features' | 'specs'

  useEffect(() => {
    fetchVehicle();
  }, [id]);

  const fetchVehicle = async () => {
    try {
      const { data } = await getVehicleById(id);
      setVehicle(data.data);
    } catch (err) {
      toast.error('Vehicle not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader type="detail" />;
  if (!vehicle) return <div className="text-center py-20 text-gray-500">Vehicle not found</div>;

  const images = vehicle.images?.length > 0
    ? vehicle.images.map(img => img.startsWith('http') ? img : `http://localhost:5000/${img}`)
    : ['https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop'];

  const seller = vehicle.sellerId;
  const estimate = priceEstimator({
    brand: vehicle.brand, model: vehicle.model,
    year: vehicle.year, km_driven: vehicle.km_driven, condition_score: 7
  });

  const chatRoomId = user ? [user.id, seller?._id].sort().join('_') + '_' + vehicle._id : null;

  const handleTestDrive = async () => {
    if (!testDriveDate) { toast.error('Please select a date'); return; }
    if (testDriveType === 'home' && !testDriveAddress) { toast.error('Please enter your home address for the test drive'); return; }
    
    try {
      // Pass the address to backend if backend supports it, else just book it
      await bookTestDrive(vehicle._id, { 
        scheduledDate: testDriveDate,
        type: testDriveType,
        address: testDriveAddress 
      });
      toast.success(`Test drive confirmed for ${testDriveType === 'home' ? 'Home Delivery' : 'Hub Visit'}!`);
      setTestDriveDate('');
      setTestDriveAddress('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to book test drive');
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Images + Details */}
        <div className="lg:col-span-3 space-y-6">
          {/* ════ Premium Viewer: Gallery | 360° Spin | 3D Model ════ */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            {/* Tab switcher */}
            <div className="flex border-b border-gray-100">
              {[
                { key: 'gallery', icon: '🖼️', label: 'Gallery' },
                { key: '360',     icon: '🔄', label: '360° Spin' },
                { key: '3d',      icon: '🧊', label: '3D Model' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setViewTab(tab.key)}
                  className={`flex-1 py-3.5 text-sm font-bold flex items-center justify-center gap-1.5 transition border-b-2 ${
                    viewTab === tab.key
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <span>{tab.icon}</span> {tab.label}
                </button>
              ))}
            </div>

            {/* ── Gallery Tab ── */}
            {viewTab === 'gallery' && (
              <div>
                <div className="relative aspect-[16/10] bg-gray-100">
                  <img src={images[currentImage]} alt={vehicle.title} className="w-full h-full object-cover" />
                  {vehicle.isInspected && (
                    <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow flex items-center gap-1">
                      🛡️ AutoTrust Assured
                    </span>
                  )}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImage(i => (i - 1 + images.length) % images.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/60 transition"
                      >‹</button>
                      <button
                        onClick={() => setCurrentImage(i => (i + 1) % images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-black/60 transition"
                      >›</button>
                    </>
                  )}
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {currentImage + 1} / {images.length}
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="flex gap-2 p-3 overflow-x-auto">
                    {images.map((img, i) => (
                      <button key={i} onClick={() => setCurrentImage(i)}
                        className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                          i === currentImage ? 'border-blue-500 shadow' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── 360° Spin Tab ── */}
            {viewTab === '360' && (
              <div className="p-3">
                <Vehicle360Spinner
                  spinImages={vehicle.spinImages || []}
                  fallbackImages={images}
                  fallbackImage={images[0]}
                />
                <p className="text-center text-xs text-gray-400 mt-2 font-medium">
                  {vehicle.spinImages?.length >= 2
                    ? `${vehicle.spinImages.length} frames — drag left/right to rotate`
                    : `Using ${images.length} gallery photos as spin frames — drag to rotate`}
                </p>
              </div>
            )}

            {/* ── 3D Model Tab ── */}
            {viewTab === '3d' && (
              <div className="p-3">
                <Vehicle3DViewer
                  modelUrl={vehicle.modelUrl3d || null}
                  make={vehicle.brand}
                  bodyType={vehicle.bodyType}
                  modelName={vehicle.model}
                />
                <p className="text-center text-xs text-gray-400 mt-2 font-medium">
                  Drag to rotate • Scroll to zoom • Tap AR to view in your space
                </p>
              </div>
            )}
          </div>

          {/* Title + Price + Wishlist */}
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{vehicle.title}</h1>
              <p className="text-lg text-gray-500 mt-1">{vehicle.brand} {vehicle.model} • {vehicle.year}</p>
              <div className="flex items-center gap-4 mt-4">
                <p className="text-4xl font-extrabold text-gray-900">{formatCurrency(vehicle.price)}</p>
                <span className="text-gray-400 text-sm">On-Road Estimate: ₹{formatCurrency(vehicle.price + 125000)}</span>
              </div>
            </div>

            <button 
              onClick={async () => {
                if(!user) return toast.error('Login to save cars');
                try {
                  toggleWishlistLocal(vehicle._id);
                  await toggleWishlist(vehicle._id);
                  toast.success(wishlistIds.includes(vehicle._id) ? 'Removed from collection' : 'Added to collection');
                } catch (err) {
                  toggleWishlistLocal(vehicle._id);
                  toast.error('Failed to update wishlist');
                }
              }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${
                wishlistIds.includes(vehicle._id) 
                ? 'border-red-100 bg-red-50 text-red-500' 
                : 'border-gray-100 text-gray-400 hover:border-red-200 hover:text-red-400'
              }`}
            >
              {wishlistIds.includes(vehicle._id) ? <HeartSolid className="w-7 h-7" /> : <HeartIcon className="w-7 h-7" />}
              <span className="text-[10px] font-bold uppercase tracking-wider">Save</span>
            </button>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'KM Driven', value: formatNumber(vehicle.km_driven) + ' km' },
              { label: 'Fuel Type', value: vehicle.fuel_type },
              { label: 'Transmission', value: vehicle.transmission },
              { label: 'Color', value: vehicle.color || 'N/A' },
              { label: 'Owners', value: vehicle.owners },
              { label: 'Views', value: formatNumber(vehicle.views) }
            ].map(spec => (
              <div key={spec.label} className="bg-white rounded-xl border border-gray-100 p-3">
                <p className="text-[10px] font-semibold text-gray-400 uppercase">{spec.label}</p>
                <p className="text-sm font-semibold text-gray-900 mt-0.5">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          {vehicle.description && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{vehicle.description}</p>
            </div>
          )}

          {/* ════ Features & Specifications Tabs ════ */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="flex border-b border-gray-100">
              {[
                { key: 'features', label: 'Features' },
                { key: 'specs',    label: 'Specifications' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setSpecsTab(tab.key)}
                  className={`flex-1 py-4 text-sm font-bold transition-all border-b-2 ${
                    specsTab === tab.key
                      ? 'border-blue-600 text-blue-600 bg-blue-50/30'
                      : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {specsTab === 'features' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    {[
                      { icon: '⏲️', label: 'Cruise Control' },
                      { icon: '🔘', label: 'Push Button Start' },
                      { icon: '🛡️', label: 'Airbags' },
                      { icon: '☀️', label: 'DRL - Daytime Running Lights' },
                      { icon: '⚙️', label: 'EBD - Electronic Brakeforce Distribution' },
                      { icon: '🎡', label: 'Steering Mounted Controls' },
                      { icon: '📶', label: 'Bluetooth Compatibility' },
                      { icon: '❄️', label: 'Rear AC' },
                      { icon: '🛑', label: 'ABS - Anti-lock Braking System' },
                      { icon: '🌬️', label: 'Air Conditioner' }
                    ].map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg grayscale group-hover:grayscale-0 transition shadow-sm border border-gray-100">
                          {feat.icon}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{feat.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <p className="text-sm text-gray-400 italic">Features and specifications bring superior driving experience and comfort.</p>
                    <button className="px-12 py-3 bg-[#f36f21] hover:bg-[#e2621a] text-white font-bold rounded-xl shadow-lg shadow-orange-200 transition-all">
                      View all
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Car overview</h3>
                    <span className="text-gray-300">^</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-8 gap-x-4">
                    {[
                      { icon: '📅', label: 'Reg. year', value: vehicle.year },
                      { icon: '⛽', label: 'Fuel', value: vehicle.fuel_type },
                      { icon: '🏎️', label: 'KM driven', value: formatNumber(vehicle.km_driven) + ' km' },
                      { icon: '⛓️', label: 'Transmission', value: vehicle.transmission },
                      { icon: '🔩', label: 'Engine capacity', value: vehicle.engine_capacity || '1493cc' },
                      { icon: '👤', label: 'Ownership', value: vehicle.owners === 1 ? '1st' : vehicle.owners + 'nd' },
                      { icon: '🗓️', label: 'Make year', value: vehicle.year },
                      { icon: '🔑', label: 'Spare key', value: 'Yes' },
                      { icon: '🏢', label: 'Reg number', value: '******' + Math.floor(1000 + Math.random() * 9000) },
                      { icon: '⛱️', label: 'Insurance', value: 'Feb 2027' },
                      { icon: '📝', label: 'Insurance type', value: '3rd Party' },
                    ].map((spec, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="text-xl opacity-70 shrink-0">{spec.icon}</div>
                        <div>
                          <p className="text-xs text-gray-400 font-medium mb-0.5">{spec.label}</p>
                          <p className="text-sm font-bold text-gray-900">{spec.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Inspection Report */}
          {vehicle.isInspected && vehicle.inspectionReport && (
            <InspectionReportView report={vehicle.inspectionReport} />
          )}
          {!vehicle.isInspected && (
            <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5 text-center">
              <p className="text-amber-800 font-medium">🔍 This vehicle has not been inspected yet</p>
              <p className="text-sm text-amber-600 mt-1">Consider requesting an inspection for added confidence</p>
            </div>
          )}
          
          {/* EMI Calculator */}
          <EmiCalculator vehiclePrice={vehicle.price} />
        </div>

        {/* Right: Seller + Actions */}
        <div className="lg:col-span-2 space-y-5">
          {/* Seller Card */}
          {seller && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
                  {seller.name?.[0] || 'S'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{seller.name}</p>
                  <p className="text-xs text-gray-500">Member since {formatDate(seller.createdAt)}</p>
                </div>
              </div>

              <button onClick={() => setShowPhone(!showPhone)}
                className="w-full py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition mb-3">
                {showPhone ? (seller.phone || 'Not available') : '📞 Show Phone Number'}
              </button>

              {user && user.id !== seller._id && (
                <>
                  <button onClick={() => setChatOpen(true)}
                    className="w-full py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent-dark transition flex items-center justify-center gap-2">
                    <ChatBubbleLeftRightIcon className="w-5 h-5" /> Chat with Seller
                  </button>
                  <button onClick={() => {
                    const offer = window.prompt(`Enter your formal offer for exactly ${vehicle.make} ${vehicle.model}:`);
                    if(offer) toast.success(`Your offer of ₹${offer} has been sent successfully.`);
                  }}
                    className="w-full py-3 bg-white border-2 border-accent text-accent mt-3 font-semibold rounded-xl hover:bg-accent hover:text-white transition flex items-center justify-center gap-2">
                    <span>🤝</span> Make an Offer
                  </button>
                </>
              )}
            </div>
          )}

          {/* AI Price Estimation */}
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
              🤖 Cars24 Price Estimate
            </h3>
            <p className="text-sm text-gray-500 mb-3">Based on market data & condition</p>
            <div className="bg-white/80 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 uppercase font-semibold">Fair Market Price</p>
              <p className="text-xl font-bold text-gray-900 mt-1">
                {formatCurrency(estimate.minPrice)} – {formatCurrency(estimate.maxPrice)}
              </p>
              {vehicle.price > estimate.maxPrice && (
                <p className="text-xs text-amber-600 mt-2 font-medium">⚠️ Listed above estimated range</p>
              )}
              {vehicle.price < estimate.minPrice && (
                <p className="text-xs text-green-600 mt-2 font-medium">✅ Great price — below market average</p>
              )}
            </div>
          </div>

          {/* Test Drive */}
          {user?.role === 'buyer' && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-accent" /> Book Test Drive
              </h3>
              
              <div className="flex gap-2 p-1 bg-gray-50 rounded-xl mb-4 border border-gray-200">
                <button 
                  onClick={() => setTestDriveType('hub')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${testDriveType === 'hub' ? 'bg-white shadow text-accent' : 'text-gray-500 hover:text-gray-900'}`}>
                  AutoTrust Hub
                </button>
                <button 
                  onClick={() => setTestDriveType('home')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1 ${testDriveType === 'home' ? 'bg-accent text-white shadow' : 'text-gray-500 hover:text-gray-900'}`}>
                  <span>🏡</span> Home Delivery
                </button>
              </div>

              {testDriveType === 'home' && (
                <div className="mb-3 animate-fade-in relative">
                  <label className="text-xs font-semibold text-gray-600 block mb-1">Delivery Address</label>
                  <textarea 
                    value={testDriveAddress}
                    onChange={e => setTestDriveAddress(e.target.value)}
                    placeholder="Enter full address or pincode"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-accent outline-none resize-none h-16" 
                  />
                </div>
              )}

              <input type="datetime-local" value={testDriveDate}
                onChange={e => setTestDriveDate(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm mb-3 focus:ring-2 focus:ring-accent outline-none" 
              />

              <button onClick={handleTestDrive}
                className="w-full py-2.5 bg-accent text-white font-bold rounded-xl hover:bg-accent-dark transition shadow-lg shadow-accent/20 text-sm">
                Confirm Booking
              </button>
            </div>
          )}

          {/* Location & QR Code */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4">
            {vehicle.location?.city && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">📍 Location</h3>
                <p className="text-sm text-gray-600">{vehicle.location.address || vehicle.location.city}, {vehicle.location.state}</p>
              </div>
            )}
            
            <div className="pt-4 border-t border-gray-100 flex flex-col items-center">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">Scan to view on Mobile</h3>
              {window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? (
                <div className="bg-red-50 p-3 rounded-lg border border-red-100 text-center text-xs mt-2">
                  <p className="text-red-600 font-bold mb-1">⚠️ Localhost Detected</p>
                  <p className="text-gray-700">Phones cannot connect to "localhost". To use this feature, open this site using your PC's WiFi IP (e.g. <span className="font-mono bg-white px-1">192.168.29.5:5173</span>) on your browser.</p>
                </div>
              ) : (
                <div className="mt-3 p-2 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 hover:border-accent transition cursor-pointer" title="Scan with Phone Camera">
                  <QRCode value={window.location.href} size={110} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Widget */}
      {chatOpen && seller && (
        <ChatBox
          roomId={chatRoomId}
          otherUser={seller}
          vehicle={vehicle}
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
        />
      )}
    </main>
  );
};

export default VehicleDetail;
