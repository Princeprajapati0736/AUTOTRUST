import { useState, useEffect } from 'react';
import { getAnalytics } from '../../services/adminService';
import { formatCurrency, formatNumber } from '../../utils/formatCurrency';
import Loader from '../../components/common/Loader';
import { Link } from 'react-router-dom';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6'];

/**
 * Admin dashboard with KPI cards, charts, and recent activity.
 */
const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data: res } = await getAnalytics();
        setData(res.data);
      } catch (err) { console.error('[AutoTrust] Analytics error:', err); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><Loader type="card" count={4} /></div>;
  if (!data) return <div className="text-center py-20 text-gray-500">Failed to load analytics</div>;

  const roleData = Object.entries(data.usersByRole || {}).map(([name, value]) => ({ name, value }));
  const statusData = Object.entries(data.listingsByStatus || {}).map(([name, value]) => ({ name, value }));
  const monthData = (data.revenueByMonth || []).map(m => ({
    month: `${m._id.month}/${m._id.year}`,
    revenue: m.revenue,
    count: m.count
  }));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        {[
          { label: 'Total Users', value: formatNumber(data.totalUsers), color: 'from-blue-500 to-blue-600' },
          { label: 'Active Listings', value: formatNumber(data.totalListings), color: 'from-green-500 to-green-600' },
          { label: 'Total Revenue', value: formatCurrency(data.totalRevenue), color: 'from-purple-500 to-purple-600' },
          { label: 'Inspections', value: formatNumber(data.totalInspections), color: 'from-amber-500 to-amber-600' },
          { label: 'Pending', value: formatNumber(data.listingsByStatus?.pending || 0), color: 'from-red-500 to-red-600', link: '/admin/listings?status=pending' }
        ].map(kpi => (
          <div key={kpi.label} className={`bg-gradient-to-br ${kpi.color} rounded-2xl p-5 text-white`}>
            <p className="text-sm font-medium opacity-80">{kpi.label}</p>
            <p className="text-2xl font-bold mt-1">{kpi.value}</p>
            {kpi.link && <Link to={kpi.link} className="text-xs underline opacity-70 mt-1 inline-block">View →</Link>}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Revenue Line Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Users Pie Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Users by Role</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={roleData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {roleData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Listings by Status */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-10">
        <h3 className="font-semibold text-gray-900 mb-4">Listings by Status</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {statusData.map((entry, i) => {
                const colors = { pending: '#F59E0B', approved: '#22C55E', rejected: '#EF4444', sold: '#94A3B8' };
                return <Cell key={i} fill={colors[entry.name] || COLORS[i]} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Manage Users', to: '/admin/users', icon: '👥' },
          { label: 'All Listings', to: '/admin/listings', icon: '🚗' },
          { label: 'Transactions', to: '/admin/transactions', icon: '💳' },
          { label: 'Analytics', to: '/admin/analytics', icon: '📊' }
        ].map(link => (
          <Link key={link.to} to={link.to}
            className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition flex items-center gap-3">
            <span className="text-2xl">{link.icon}</span>
            <span className="text-sm font-semibold text-gray-900">{link.label}</span>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default AdminDashboard;
