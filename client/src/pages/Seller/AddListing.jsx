import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createVehicle } from '../../services/vehicleService';
import { BRANDS, BRAND_LIST, FUEL_TYPES, TRANSMISSION_TYPES, INDIAN_STATES } from '../../utils/constants';
import toast from 'react-hot-toast';
import { CloudArrowUpIcon, XMarkIcon } from '@heroicons/react/24/outline';

/**
 * Multi-step form for adding a new vehicle listing.
 */
const AddListing = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', brand: '', model: '', year: new Date().getFullYear(),
    price: '', km_driven: '', fuel_type: 'Petrol', transmission: 'Manual',
    color: '', owners: 1, city: '', state: '', lat: '', lng: ''
  });

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 10) { toast.error('Max 10 images'); return; }
    setImages(prev => [...prev, ...files]);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => setPreviews(prev => [...prev, e.target.result]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const validateStep = () => {
    if (step === 1) {
      if (!form.title || !form.brand || !form.model || !form.year || !form.price) {
        toast.error('Please fill all required fields'); return false;
      }
    }
    if (step === 2) {
      if (!form.city || !form.state) { toast.error('City and state are required'); return false; }
      if (images.length === 0) { toast.error('Please upload at least 1 image'); return false; }
    }
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      images.forEach(img => formData.append('images', img));

      await createVehicle(formData);
      toast.success('Listing submitted for review!');
      navigate('/seller/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create listing');
    } finally { setSubmitting(false); }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Add New Listing</h1>
      <p className="text-sm text-gray-500 mb-8">Fill in the details to list your vehicle</p>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex-1 flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
              step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
            }`}>{s}</div>
            <span className="text-xs font-medium text-gray-500 hidden sm:inline">
              {s === 1 ? 'Details' : s === 2 ? 'Photos' : 'Submit'}
            </span>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        {/* Step 1: Vehicle Details */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
              <input type="text" value={form.title} onChange={e => update('title', e.target.value)}
                placeholder="e.g. 2020 Hyundai Creta SX - Well Maintained"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Brand *</label>
                <select value={form.brand} onChange={e => { update('brand', e.target.value); update('model', ''); }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="">Select Brand</option>
                  {BRAND_LIST.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Model *</label>
                <select value={form.model} onChange={e => update('model', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="">Select Model</option>
                  {(BRANDS[form.brand] || []).map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Year *</label>
                <input type="number" value={form.year} onChange={e => update('year', e.target.value)}
                  min={1990} max={new Date().getFullYear()}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Price (₹) *</label>
                <input type="number" value={form.price} onChange={e => update('price', e.target.value)}
                  placeholder="850000"
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">KM Driven</label>
                <input type="number" value={form.km_driven} onChange={e => update('km_driven', e.target.value)}
                  placeholder="45000"
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Fuel Type</label>
                <select value={form.fuel_type} onChange={e => update('fuel_type', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  {FUEL_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Transmission</label>
                <select value={form.transmission} onChange={e => update('transmission', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  {TRANSMISSION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Owners</label>
                <input type="number" value={form.owners} onChange={e => update('owners', e.target.value)} min={1} max={5}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Color</label>
              <input type="text" value={form.color} onChange={e => update('color', e.target.value)} placeholder="Silver"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={4}
                placeholder="Describe your vehicle's condition, features, and history..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
            </div>
          </div>
        )}

        {/* Step 2: Location & Images */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                <input type="text" value={form.city} onChange={e => update('city', e.target.value)} placeholder="Mumbai"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">State *</label>
                <select value={form.state} onChange={e => update('state', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="">Select State</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Photos * (Min 1, Max 10)</label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-8 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition">
                <CloudArrowUpIcon className="w-10 h-10 text-gray-400 mb-2" />
                <p className="text-sm font-medium text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP — Max 5MB each</p>
                <input type="file" multiple accept="image/*" onChange={handleImages} className="sr-only" />
              </label>

              {previews.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {previews.map((src, i) => (
                    <div key={i} className="relative group">
                      <img src={src} alt="" className="w-full h-20 object-cover rounded-xl" />
                      <button onClick={() => removeImage(i)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <XMarkIcon className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Submit */}
        {step === 3 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🚗</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Ready to Submit!</h2>
            <p className="text-sm text-gray-500 mb-6">Your listing will be reviewed within 24 hours</p>
            <div className="bg-gray-50 rounded-xl p-4 max-w-sm mx-auto mb-6 text-left">
              <p className="text-sm"><strong>Vehicle:</strong> {form.brand} {form.model} {form.year}</p>
              <p className="text-sm"><strong>Price:</strong> ₹{parseInt(form.price).toLocaleString('en-IN')}</p>
              <p className="text-sm"><strong>Location:</strong> {form.city}, {form.state}</p>
              <p className="text-sm"><strong>Photos:</strong> {images.length}</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-5 border-t border-gray-100">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
              Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button onClick={() => { if (validateStep()) setStep(step + 1); }}
              className="px-8 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-sm">
              Continue
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting}
              className="px-8 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-sm disabled:opacity-50 flex items-center gap-2">
              {submitting ? 'Submitting...' : 'Submit Listing'}
            </button>
          )}
        </div>
      </div>
    </main>
  );
};

export default AddListing;
