import { useContext } from "react";
import { Navigate } from "react-router-dom";
 
import AuthContext from "./AuthContext";
 
const ProtectedRoute = ({ children, accessBy }) => {
  const { user } = useContext(AuthContext);
 
  if (accessBy == "non-authenticated") {
    if (!user) {
      <Navigate to="/unauthorized"></Navigate>
    }
  } else if (accessBy === "authenticated") {
    if (user) {
      return children;
    }
  }
 
  return <Navigate to="/unauthorized"></Navigate>;
};
 
export default ProtectedRoute;