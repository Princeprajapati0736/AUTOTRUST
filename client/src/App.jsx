import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import PrivateRoute from './components/common/PrivateRoute';
import ScrollToTop from './components/common/ScrollToTop';
import AIChatBox from './components/common/AIChatBox';

// Pages
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Browse from './pages/Buyer/Browse';
import VehicleDetail from './pages/Buyer/VehicleDetail';
import Wishlist from './pages/Buyer/Wishlist';
import SellerDashboard from './pages/Seller/Dashboard';
import AddListing from './pages/Seller/AddListing';
import InspectorDashboard from './pages/Inspector/Dashboard';
import SubmitReport from './pages/Inspector/SubmitReport';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminListings from './pages/Admin/Listings';
import AdminTransactions from './pages/Admin/Transactions';
import StaticPage from './pages/StaticPage';
import ExpertReviews from './pages/ExpertReviews';
import Pricing from './pages/Pricing';
import ServicesPage from './pages/Services';
import ShowroomsPage from './pages/Showrooms';
import InspectionPage from './pages/Inspection';
import Wallpapers from './pages/Wallpapers';
import CitiesPage from './pages/Cities';
import Modifications from './pages/Modifications';
import VehicleConfiguratorPage from './pages/configurator/VehicleConfiguratorPage';

/**
 * Main App component with Navbar, routing, and Footer.
 */
const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface)] relative">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="/expert-reviews" element={<ExpertReviews />} />
          <Route path="/pricing" element={<Pricing />} />
          
          {/* Static Pages */}
          <Route path="/about" element={<StaticPage />} />
          <Route path="/careers" element={<StaticPage />} />
          <Route path="/testimonials" element={<StaticPage />} />
          <Route path="/privacy" element={<StaticPage />} />
          <Route path="/faq" element={<StaticPage />} />
          <Route path="/contact" element={<StaticPage />} />
          <Route path="/terms" element={<StaticPage />} />
          <Route path="/finance" element={<StaticPage />} />
          <Route path="/challan" element={<StaticPage />} />
          <Route path="/corporate" element={<StaticPage />} />
          <Route path="/offers" element={<StaticPage />} />
          {/* BBT-style Pages */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/showrooms" element={<ShowroomsPage />} />
          <Route path="/inspection" element={<InspectionPage />} />
          <Route path="/wallpapers" element={<Wallpapers />} />
          <Route path="/cities" element={<CitiesPage />} />
          <Route path="/modifications" element={<Modifications />} />
          <Route path="/configurator" element={<VehicleConfiguratorPage />} />

          {/* Buyer */}
          <Route path="/wishlist" element={
            <PrivateRoute role="buyer"><Wishlist /></PrivateRoute>
          } />

          {/* Seller */}
          <Route path="/seller/dashboard" element={
            <PrivateRoute role="seller"><SellerDashboard /></PrivateRoute>
          } />
          <Route path="/seller/add-listing" element={
            <PrivateRoute role="seller"><AddListing /></PrivateRoute>
          } />

          {/* Inspector */}
          <Route path="/inspector/dashboard" element={
            <PrivateRoute role="inspector"><InspectorDashboard /></PrivateRoute>
          } />
          <Route path="/inspector/report/:vehicleId" element={
            <PrivateRoute role="inspector"><SubmitReport /></PrivateRoute>
          } />

          {/* Admin */}
          <Route path="/admin/dashboard" element={
            <PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>
          } />
          <Route path="/admin/users" element={
            <PrivateRoute role="admin"><AdminUsers /></PrivateRoute>
          } />
          <Route path="/admin/listings" element={
            <PrivateRoute role="admin"><AdminListings /></PrivateRoute>
          } />
          <Route path="/admin/transactions" element={
            <PrivateRoute role="admin"><AdminTransactions /></PrivateRoute>
          } />

          {/* 404 */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
              <p className="text-7xl mb-4">🚧</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h1>
              <p className="text-gray-500 text-sm">The page you're looking for doesn't exist or has been moved.</p>
              <a href="/" className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition">Go Home</a>
            </div>
          } />
        </Routes>
      </main>

      <AIChatBox />
      <Footer />
    </div>
  );
};

export default App;
