import { useState, useEffect } from 'react';
import { getAllTransactions } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import Loader from '../../components/common/Loader';

/**
 * Admin transactions page.
 */
const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getAllTransactions({ limit: 50 });
        setTransactions(data.data || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    success: 'bg-green-100 text-green-700',
    failed: 'bg-red-100 text-red-700',
    refunded: 'bg-gray-100 text-gray-700'
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Transactions</h1>

      {loading ? <Loader type="table" count={10} /> : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Type</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-4 text-sm text-gray-900">{t.userId?.name || '—'}</td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">{t.type}</span>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-900">{formatCurrency(t.amount)}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${statusColors[t.status] || ''}`}>{t.status}</span>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500">{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {transactions.length === 0 && <div className="text-center py-12 text-gray-500">No transactions yet</div>}
        </div>
      )}
    </main>
  );
};

export default AdminTransactions;
