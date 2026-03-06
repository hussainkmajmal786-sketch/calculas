import { Navigate } from 'react-router-dom';
import { useAuth } from '../firebase/AuthContext';
import { roleRoutes } from '../utils/constants';

const ProtectedRoute = ({ children, role }) => {
  const { firebaseUser, profile, loading } = useAuth();

  if (loading) return <div className="grid min-h-screen place-content-center">Loading...</div>;
  if (!firebaseUser || !profile) return <Navigate to="/login" replace />;
  if (profile.banned) return <Navigate to="/" replace />;
  if (profile.role !== role) return <Navigate to={roleRoutes[profile.role]} replace />;

  return children;
};

export default ProtectedRoute;
