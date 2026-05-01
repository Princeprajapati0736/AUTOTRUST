import { useState, useEffect } from 'react';
import { getAllListings, approveListing, rejectListing } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import { STATUS_COLORS, VEHICLE_STATUSES } from '../../utils/constants';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';

/**
 * Admin listings management with approve/reject functionality.
 */
const AdminListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [rejectModal, setRejectModal] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => { fetchListings(); }, [page, statusFilter]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const { data } = await getAllListings({ page, limit: 20, status: statusFilter });
      setListings(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    try {
      await approveListing(id);
      toast.success('Listing approved');
      fetchListings();
    } catch (err) { toast.error('Failed'); }
  };

  const handleReject = async () => {
    try {
      await rejectListing(rejectModal, { reason: rejectReason });
      toast.success('Listing rejected');
      setRejectModal(null);
      setRejectReason('');
      fetchListings();
    } catch (err) { toast.error('Failed'); }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Listing Management</h1>

      <div className="flex gap-3 mb-6">
        <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="">All Status</option>
          {VEHICLE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <Loader type="table" count={8} /> : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Vehicle</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Seller</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Price</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {listings.map(l => {
                  const sc = STATUS_COLORS[l.status] || STATUS_COLORS.pending;
                  return (
                    <tr key={l._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={l.images?.[0] || 'https://via.placeholder.com/60'} alt="" className="w-12 h-9 rounded-lg object-cover bg-gray-100" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{l.title}</p>
                            <p className="text-xs text-gray-500">{l.brand} {l.model}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">{l.sellerId?.name || '—'}</td>
                      <td className="px-5 py-4 text-sm font-semibold">{formatCurrency(l.price)}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${sc.bg} ${sc.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} /> {l.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-gray-500">{formatDate(l.createdAt)}</td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2 justify-end">
                          {l.status === 'pending' && (
                            <>
                              <button onClick={() => handleApprove(l._id)}
                                className="px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition">Approve</button>
                              <button onClick={() => setRejectModal(l._id)}
                                className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition">Reject</button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      <Modal isOpen={!!rejectModal} onClose={() => setRejectModal(null)} title="Reject Listing">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason for rejection</label>
            <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} rows={3}
              placeholder="Enter reason..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div className="flex gap-3 justify-end">
            <button onClick={() => setRejectModal(null)} className="px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50">Cancel</button>
            <button onClick={handleReject} className="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700">Reject</button>
          </div>
        </div>
      </Modal>
    </main>
  );
};

export default AdminListings;
