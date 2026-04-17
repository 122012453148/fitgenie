import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import LandingPage    from './pages/LandingPage';
import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import ProfileSetup   from './pages/ProfileSetup';
import Dashboard      from './pages/Dashboard';
import PlanPage       from './pages/PlanPage';
import ProgressPage   from './pages/ProgressPage';
import AIChatPage     from './pages/AIChatPage';
import AdminPanel     from './pages/AdminPanel';
import NotFound       from './pages/NotFound';

// ─── Route Guards ─────────────────────────────────────────────────────────
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  return user ? children : <Navigate to="/login" replace />;
};

const ProfileGuard = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!user.isProfileComplete) return <Navigate to="/profile-setup" replace />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!user || user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
};

// ─── App ──────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"        element={<LandingPage />} />
      <Route path="/login"   element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register"element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Auth required — profile NOT required */}
      <Route path="/profile-setup" element={<PrivateRoute><ProfileSetup /></PrivateRoute>} />

      {/* Auth + Profile required */}
      <Route path="/dashboard" element={<ProfileGuard><Dashboard /></ProfileGuard>} />
      <Route path="/plan"      element={<ProfileGuard><PlanPage /></ProfileGuard>} />
      <Route path="/progress"  element={<ProfileGuard><ProgressPage /></ProfileGuard>} />
      <Route path="/ai-chat"   element={<ProfileGuard><AIChatPage /></ProfileGuard>} />

      {/* Admin */}
      <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1f35',
              color: '#f0f2ff',
              border: '1px solid rgba(108,99,255,0.3)',
              borderRadius: '12px',
              fontSize: '0.9rem',
            },
            success: { iconTheme: { primary: '#2ed573', secondary: '#1a1f35' } },
            error:   { iconTheme: { primary: '#ff4757', secondary: '#1a1f35' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
