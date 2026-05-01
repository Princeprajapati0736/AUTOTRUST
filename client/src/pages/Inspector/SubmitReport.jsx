import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { submitReport } from '../../services/inspectionService';
import { healthScore as calcHealth } from '../../utils/healthScore';
import { formatCurrency } from '../../utils/formatCurrency';
import { RISK_COLORS } from '../../utils/constants';
import toast from 'react-hot-toast';
import { CloudArrowUpIcon } from '@heroicons/react/24/outline';

/**
 * Inspection report submission form with live score preview.
 */
const SubmitReport = () => {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState([]);

  const [form, setForm] = useState({
    engineCondition: 7, exteriorCondition: 7, interiorCondition: 7,
    tyresCondition: 7, electricalsCondition: 7,
    accidentHistory: false, floodDamage: false, remarks: ''
  });

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  // Live score preview
  const preview = calcHealth(form);
  const riskStyle = RISK_COLORS[preview.riskLevel] || RISK_COLORS.Medium;

  const conditions = [
    { key: 'engineCondition', label: 'Engine Condition' },
    { key: 'exteriorCondition', label: 'Exterior Condition' },
    { key: 'interiorCondition', label: 'Interior Condition' },
    { key: 'tyresCondition', label: 'Tyre Condition' },
    { key: 'electricalsCondition', label: 'Electricals Condition' }
  ];

  const getSliderColor = (val) => {
    if (val <= 4) return 'accent-red-500';
    if (val <= 7) return 'accent-amber-500';
    return 'accent-green-500';
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 10) { toast.error('Max 10 images'); return; }
    setImages(prev => [...prev, ...files]);
  };

  const handleSubmit = async () => {
    if (!form.remarks.trim()) { toast.error('Remarks are required'); return; }
    if (images.length < 1) { toast.error('Please upload at least 1 inspection photo'); return; }

    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      images.forEach(img => formData.append('images', img));

      await submitReport(vehicleId, formData);
      toast.success('Report submitted successfully!');
      navigate('/inspector/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit report');
    } finally { setSubmitting(false); }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Submit Inspection Report</h1>
      <p className="text-sm text-gray-500 mb-8">Vehicle ID: {vehicleId}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
          {/* Condition Sliders */}
          {conditions.map(c => (
            <div key={c.key}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">{c.label}</label>
                <span className={`text-sm font-bold ${form[c.key] >= 7 ? 'text-green-600' : form[c.key] >= 4 ? 'text-amber-600' : 'text-red-600'}`}>
                  {form[c.key]}/10
                </span>
              </div>
              <input type="range" min={1} max={10} value={form[c.key]}
                onChange={e => update(c.key, parseInt(e.target.value))}
                className={`w-full h-2 rounded-full cursor-pointer ${getSliderColor(form[c.key])}`} />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>Poor</span><span>Average</span><span>Excellent</span>
              </div>
            </div>
          ))}

          {/* History Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.accidentHistory}
                onChange={e => update('accidentHistory', e.target.checked)}
                className="w-4 h-4 accent-red-500 rounded" />
              <span className="text-sm text-gray-700">Accident History</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.floodDamage}
                onChange={e => update('floodDamage', e.target.checked)}
                className="w-4 h-4 accent-red-500 rounded" />
              <span className="text-sm text-gray-700">Flood Damage</span>
            </label>
          </div>

          {/* Remarks */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Inspector Remarks *</label>
            <textarea value={form.remarks} onChange={e => update('remarks', e.target.value)}
              rows={4} placeholder="Detailed observations about the vehicle condition..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>

          {/* Photos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Inspection Photos (Min 1, Max 10)</label>
            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-blue-400 transition">
              <CloudArrowUpIcon className="w-6 h-6 text-gray-400" />
              <span className="text-sm text-gray-500">Upload photos</span>
              <input type="file" multiple accept="image/*" onChange={handleImages} className="sr-only" />
            </label>
            {images.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">{images.length} photo(s) selected</p>
            )}
          </div>

          <button onClick={handleSubmit} disabled={submitting}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50">
            {submitting ? 'Submitting...' : 'Submit Report'}
          </button>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Live Preview</h3>
            <div className="text-center mb-4">
              <p className={`text-4xl font-extrabold ${preview.overallScore >= 7 ? 'text-green-600' : preview.overallScore >= 4 ? 'text-amber-600' : 'text-red-600'}`}>
                {preview.overallScore}
              </p>
              <p className="text-xs text-gray-500">/10 Overall</p>
            </div>
            <div className="text-center mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${riskStyle.bg} ${riskStyle.text}`}>
                {preview.riskLevel} Risk
              </span>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase font-semibold">Est. Repair</p>
              <p className="text-sm font-bold text-gray-900">
                {formatCurrency(preview.estimatedRepairCost.min)} – {formatCurrency(preview.estimatedRepairCost.max)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SubmitReport;
