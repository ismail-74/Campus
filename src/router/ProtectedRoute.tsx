import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { Role } from "../types";
//types
interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole: Role;
}

//protected route
const ProtectedRoute = ({ children, allowedRole }: ProtectedRouteProps) => {
  const { state } = useAuth();
  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (state.role !== allowedRole) {
    return <Navigate to={`/${state.role}`} replace />;
  }
  return <>{children}</>;
};
export default ProtectedRoute;
