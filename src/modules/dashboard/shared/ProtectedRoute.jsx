import { Navigate } from "react-router-dom";
import useAuthStore from "../../shared/store/userAuthStore";

const ProtectedRoute = ({ children }) => {
  const user = useAuthStore(state => state.user);

  if (!user) {
    // Agar user login nahi hai, login page par redirect
    return <Navigate to="/login" replace />;
  }

  return children; // Agar login hai, dashboard dikhao
};

export default ProtectedRoute;
