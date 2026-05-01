import { useState, useEffect } from 'react';
import { getAllUsers, blockUser, approveInspector } from '../../services/adminService';
import { formatDate } from '../../utils/formatCurrency';
import { USER_ROLES } from '../../utils/constants';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';

/**
 * Admin users management page with search, filter, block/unblock, and approve inspector.
 */
const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [confirmModal, setConfirmModal] = useState(null);

  useEffect(() => { fetchUsers(); }, [page, roleFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getAllUsers({ page, limit: 20, role: roleFilter, search });
      setUsers(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleBlock = async (userId) => {
    try {
      const { data } = await blockUser(userId);
      toast.success(data.message);
      fetchUsers();
      setConfirmModal(null);
    } catch (err) { toast.error('Failed'); }
  };

  const handleApprove = async (userId) => {
    try {
      await approveInspector(userId);
      toast.success('Inspector approved');
      fetchUsers();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">User Management</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input type="text" placeholder="Search by name or email..." value={search}
          onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && fetchUsers()}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="">All Roles</option>
          {USER_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <button onClick={fetchUsers} className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition text-sm">Search</button>
      </div>

      {loading ? <Loader type="table" count={10} /> : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                          {u.name?.[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{u.name}</p>
                          <p className="text-xs text-gray-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full capitalize">{u.role}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        {u.isBlocked && <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded-full">BLOCKED</span>}
                        {u.isVerified && <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">VERIFIED</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => setConfirmModal(u)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${u.isBlocked ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-red-50 text-red-700 hover:bg-red-100'}`}>
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                        {u.role === 'inspector' && !u.isVerified && (
                          <button onClick={() => handleApprove(u._id)}
                            className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition">
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Confirm Modal */}
      <Modal isOpen={!!confirmModal} onClose={() => setConfirmModal(null)} title={`${confirmModal?.isBlocked ? 'Unblock' : 'Block'} User`}>
        <p className="text-sm text-gray-600 mb-5">
          Are you sure you want to {confirmModal?.isBlocked ? 'unblock' : 'block'} <strong>{confirmModal?.name}</strong>?
        </p>
        <div className="flex gap-3 justify-end">
          <button onClick={() => setConfirmModal(null)} className="px-4 py-2 text-sm text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50">Cancel</button>
          <button onClick={() => handleBlock(confirmModal._id)}
            className={`px-4 py-2 text-sm font-semibold text-white rounded-xl ${confirmModal?.isBlocked ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
            {confirmModal?.isBlocked ? 'Unblock' : 'Block'}
          </button>
        </div>
      </Modal>
    </main>
  );
};

export default AdminUsers;
