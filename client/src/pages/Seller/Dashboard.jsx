import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyListings, deleteVehicle } from '../../services/vehicleService';
import { requestInspection } from '../../services/inspectionService';
import { formatCurrency, formatNumber } from '../../utils/formatCurrency';
import { STATUS_COLORS } from '../../utils/constants';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';
import { PlusIcon, TrashIcon, PencilIcon, EyeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

/**
 * Seller dashboard with stats, listings, and quick actions.
 */
const SellerDashboard = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => { fetchListings(); }, []);

  const fetchListings = async () => {
    try {
      const { data } = await getMyListings();
      setListings(data.data || []);
    } catch (err) {
      toast.error('Failed to load listings');
    } finally { setLoading(false); }
  };

  const stats = {
    total: listings.length,
    active: listings.filter(l => l.status === 'approved').length,
    views: listings.reduce((sum, l) => sum + (l.views || 0), 0),
    pending: listings.filter(l => l.status === 'pending').length
  };

  const handleDelete = async () => {
    try {
      await deleteVehicle(deleteModal);
      setListings(prev => prev.filter(l => l._id !== deleteModal));
      toast.success('Listing deleted');
      setDeleteModal(null);
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const handleInspection = async (vehicleId) => {
    try {
      await requestInspection(vehicleId, {});
      toast.success('Inspection requested');
      fetchListings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to request inspection');
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Seller Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your vehicle listings and view performance</p>
          
          {/* Trust Score & AutoCoins Badges */}
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full border border-green-100">
              <span className="text-sm">🛡️</span>
              <span className="text-xs font-bold text-green-700">Trust Score: 98/100</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-100">
              <span className="text-sm">🪙</span>
              <span className="text-xs font-bold text-amber-700">450 AutoCoins</span>
            </div>
          </div>
        </div>
        <Link to="/seller/add-listing"
          className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition text-sm">
          <PlusIcon className="w-4 h-4" /> Add Listing
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Listings', value: stats.total, color: 'bg-blue-50 text-blue-700' },
          { label: 'Active', value: stats.active, color: 'bg-green-50 text-green-700' },
          { label: 'Total Views', value: formatNumber(stats.views), color: 'bg-purple-50 text-purple-700' },
          { label: 'Pending', value: stats.pending, color: 'bg-amber-50 text-amber-700' }
        ].map(s => (
          <div key={s.label} className={`${s.color} rounded-2xl p-5`}>
            <p className="text-sm font-medium opacity-70">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Listings */}
      {loading ? <Loader type="table" count={5} /> : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Vehicle</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Views</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.map(l => {
                  const sc = STATUS_COLORS[l.status] || STATUS_COLORS.pending;
                  return (
                    <tr key={l._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={l.images?.[0] || 'https://via.placeholder.com/60'} alt={l.title}
                            className="w-12 h-9 rounded-lg object-cover bg-gray-100" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{l.title}</p>
                            <p className="text-xs text-gray-500">{l.brand} {l.model} • {l.year}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-900">{formatCurrency(l.price)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${sc.bg} ${sc.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} /> {l.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1"><EyeIcon className="w-4 h-4" /> {l.views}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/seller/edit-listing/${l._id}`}
                            className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600" title="Edit">
                            <PencilIcon className="w-4 h-4" />
                          </Link>
                          {!l.isInspected && !l.inspectionRequested && (
                            <button onClick={() => handleInspection(l._id)}
                              className="p-2 hover:bg-green-50 rounded-lg transition text-green-600" title="Request Inspection">
                              <MagnifyingGlassIcon className="w-4 h-4" />
                            </button>
                          )}
                          <button onClick={() => setDeleteModal(l._id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition text-red-500" title="Delete">
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {listings.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium">No listings yet</p>
              <Link to="/seller/add-listing" className="text-blue-600 text-sm font-semibold mt-2 inline-block">Create your first listing →</Link>
            </div>
          )}
        </div>
      )}

      {/* Delete Modal */}
      <Modal isOpen={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Listing">
        <p className="text-sm text-gray-600 mb-5">Are you sure you want to delete this listing? This action cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={() => setDeleteModal(null)} className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50">Cancel</button>
          <button onClick={handleDelete} className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700">Delete</button>
        </div>
      </Modal>
    </main>
  );
};

export default SellerDashboard;
