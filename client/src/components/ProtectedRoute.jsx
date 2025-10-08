

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/authContext.jsx';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    // Show a loading indicator while we check the user's auth status
    return (
      <div className="min-h-screen bg-gray-900 flex justify-center items-center text-white">
        Loading...
      </div>
    );
  }

  // If the user is authenticated, render the child route.
  // Otherwise, navigate them to the login page.
  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;