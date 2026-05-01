import { useState } from 'react';
import { XMarkIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '../../utils/formatCurrency';
import api from '../../services/api';
import toast from 'react-hot-toast';

const InstantValuationModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    km_driven: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEstimate = async (e) => {
    e.preventDefault();
    if (!formData.brand || !formData.model || !formData.year || !formData.km_driven) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      setLoading(true);
      // Calls the AI Price Estimator logic on the backend
      const { data } = await api.post('/vehicles/estimate-price', formData);
      setResult(data.data);
      setStep(2);
    } catch (err) {
      console.error(err);
      toast.error('Failed to get estimate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setResult(null);
    setFormData({ brand: '', model: '', year: '', km_driven: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm font-sans tracking-widest uppercase">
      <div className="bg-white max-w-xl w-full border border-gray-200 shadow-2xl relative overflow-hidden animate-fade-in">
        
        {/* Header */}
        <div className="bg-blue-600 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-blue-200 animate-pulse" />
            <h3 className="font-extrabold text-lg">AI CASH VALUATION</h3>
          </div>
          <button onClick={resetAndClose} className="hover:text-blue-200 transition-colors">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Step 1: Input Form */}
        {step === 1 && (
          <form onSubmit={handleEstimate} className="p-6 md:p-8 max-h-[85vh] overflow-y-auto">
            <p className="text-[10px] md:text-xs text-gray-500 mb-6 font-bold">ENTER VEHICLE DETAILS FOR AN INSTANT MARKET ESTIMATE.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1 md:mb-2">BRAND / MAKE</label>
                <input 
                  type="text" name="brand" value={formData.brand} onChange={handleChange} required
                  placeholder="e.g. BMW" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:border-blue-600 outline-none text-black font-bold placeholder:text-gray-300 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-2">MODEL</label>
                <input 
                  type="text" name="model" value={formData.model} onChange={handleChange} required
                  placeholder="e.g. X5" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:border-blue-600 outline-none text-black font-bold placeholder:text-gray-300 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-2">MANUFACTURING YEAR</label>
                <input 
                  type="number" name="year" value={formData.year} onChange={handleChange} required
                  placeholder="e.g. 2019" min="2000" max={new Date().getFullYear()}
                  className="w-full border-b-2 border-gray-200 py-2 focus:border-blue-600 outline-none text-black font-bold placeholder:text-gray-300 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-2">KM DRIVEN</label>
                <input 
                  type="number" name="km_driven" value={formData.km_driven} onChange={handleChange} required
                  placeholder="e.g. 45000" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:border-blue-600 outline-none text-black font-bold placeholder:text-gray-300 transition-colors"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-black text-white font-bold text-xs hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? 'CALCULATING...' : 'GET FREE QUOTE'} <span className="opacity-50">→</span>
            </button>
          </form>
        )}

        {/* Step 2: Result */}
        {step === 2 && result && (
          <div className="p-6 md:p-8 text-center max-h-[85vh] overflow-y-auto">
            <h4 className="text-[10px] md:text-xs font-bold text-blue-600 tracking-[0.2em] mb-2 md:mb-4">ESTIMATED VALUATION RANGE</h4>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 my-6 py-6 md:py-8 border-y border-gray-100 bg-gray-50">
              <span className="text-xl md:text-2xl font-light text-gray-400">{formatCurrency(result.estimatedValue * 0.95)}</span>
              <span className="hidden sm:inline text-gray-300">-</span>
              <span className="text-3xl md:text-4xl font-black text-black">{formatCurrency(result.estimatedValue)}</span>
            </div>
            
            <p className="text-[10px] md:text-xs font-bold text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
              THIS IS AN AI-GENERATED ESTIMATE BASED ON REAL-TIME MARKET DATA FOR {formData.year} {formData.brand} {formData.model}. 
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-3 md:py-4 border border-black text-black font-bold text-[10px] md:text-xs hover:bg-gray-50 transition-colors w-full">
                RECALCULATE
              </button>
              <button onClick={resetAndClose} className="flex-1 py-3 md:py-4 bg-blue-600 text-white font-bold text-[10px] md:text-xs hover:bg-blue-700 transition-colors w-full">
                LIST MY CAR NOW
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstantValuationModal;
