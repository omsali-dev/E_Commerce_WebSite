import React, { useContext, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';

const PrivateRoute = ({ children }) => {
  const { token } = useContext(ShopContext);
  const location = useLocation();

  // If not logged in, redirect to login with `next` param
  if (!token) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return children;
};

export default PrivateRoute;
