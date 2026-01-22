import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const reduxToken = useSelector((state) => state.Login?.Token);
  const cookieToken = Cookies.get("jwtToken");
  const location = useLocation();

  if (!reduxToken && !cookieToken) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
