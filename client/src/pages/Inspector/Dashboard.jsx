import { useState, useEffect } from 'react';
import { getPendingRequests, acceptRequest, rejectRequest } from '../../services/inspectionService';
import Loader from '../../components/common/Loader';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import toast from 'react-hot-toast';
import { CheckCircleIcon, XCircleIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

/**
 * Inspector dashboard with pending, active, and completed tabs.
 */
const InspectorDashboard = () => {
  const [tab, setTab] = useState('pending');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    try {
      const { data } = await getPendingRequests();
      setRequests(data.data || []);
    } catch (err) {
      console.error('[AutoTrust] Fetch requests error:', err);
    } finally { setLoading(false); }
  };

  const handleAccept = async (id) => {
    try {
      await acceptRequest(id);
      toast.success('Inspection accepted');
      fetchRequests();
    } catch (err) { toast.error('Failed to accept'); }
  };

  const handleReject = async (id) => {
    try {
      await rejectRequest(id);
      toast.success('Request rejected');
      fetchRequests();
    } catch (err) { toast.error('Failed to reject'); }
  };

  const tabs = [
    { key: 'pending', label: 'Pending Requests' },
    { key: 'active', label: 'My Active Jobs' },
    { key: 'completed', label: 'Completed' }
  ];

  const filtered = requests.filter(r => {
    if (tab === 'pending') return r.status === 'pending';
    if (tab === 'active') return r.status === 'accepted';
    return r.status === 'completed';
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Inspector Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8">Manage inspection requests and submit reports</p>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200 pb-0">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition -mb-px ${
              tab === t.key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? <Loader type="card" count={3} /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.length > 0 ? filtered.map(req => (
            <div key={req._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {req.vehicleId?.images?.[0] && (
                <img src={req.vehicleId.images[0]} alt="" className="w-full h-40 object-cover" />
              )}
              <div className="p-5">
                <h3 className="font-semibold text-gray-900">{req.vehicleId?.title || 'Vehicle'}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Seller: {req.sellerId?.name || 'Unknown'} • {req.vehicleId?.location?.city || ''}
                </p>
                <p className="text-xs text-gray-400 mt-1">Requested: {formatDate(req.createdAt)}</p>

                {tab === 'pending' && (
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => handleAccept(req._id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition text-sm">
                      <CheckCircleIcon className="w-4 h-4" /> Accept
                    </button>
                    <button onClick={() => handleReject(req._id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition text-sm">
                      <XCircleIcon className="w-4 h-4" /> Reject
                    </button>
                  </div>
                )}
                {tab === 'active' && (
                  <Link to={`/inspector/report/${req.vehicleId?._id}`}
                    className="flex items-center justify-center gap-2 w-full mt-4 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition text-sm">
                    <ClipboardDocumentListIcon className="w-4 h-4" /> Submit Report
                  </Link>
                )}
              </div>
            </div>
          )) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              <p className="text-lg">No {tab} requests</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
};

export default InspectorDashboard;
