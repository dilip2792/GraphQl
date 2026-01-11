import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token = localStorage.getItem("token");

  // not logged in → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // logged in → render protected route
  return <Outlet />;
};

export default PrivateRoute;
