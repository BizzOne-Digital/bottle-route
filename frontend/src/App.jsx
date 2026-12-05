import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './hooks/useAuth';
import { OrderNowModalProvider } from './context/OrderNowModalContext';

// Layouts
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import LandingPage from './pages/LandingPage';
import Faq from './pages/Faq';
import NotFound from './pages/NotFound';
import { LANDING_PAGES } from './seo/seoData';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminPricing from './pages/admin/AdminPricing';
import AdminSettings from './pages/admin/AdminSettings';
import AdminBlogs from './pages/admin/AdminBlogs';

// Global Styles
import './styles/global.css';

export default function App() {
  return (
    <AuthProvider>
      <OrderNowModalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e2d22',
              color: '#f8faf8',
              border: '1px solid rgba(46,125,50,0.3)',
              fontSize: '0.875rem',
            },
            success: { iconTheme: { primary: '#2e7d32', secondary: '#f8faf8' } },
            error: { iconTheme: { primary: '#ef5350', secondary: '#f8faf8' } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/faq" element={<Faq />} />
            {Object.keys(LANDING_PAGES).map((path) => (
              <Route key={path} path={path} element={<LandingPage />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="pricing" element={<AdminPricing />} />
            <Route path="blog" element={<AdminBlogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

        </Routes>
      </BrowserRouter>
      </OrderNowModalProvider>
    </AuthProvider>
  );
}
