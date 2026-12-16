import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./useAuth.js";

export default function RequireAuth({ roles, children }) {
  const { token, user } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}
