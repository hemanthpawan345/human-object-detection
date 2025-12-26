import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useUser();
  const { showToast } = useToast();

  // Wait until auth state is resolved
  if (loading) return null;

  // If NOT logged in, redirect to login
  if (!user) {
    showToast("Please login to continue", "warning");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
