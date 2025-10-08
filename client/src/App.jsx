
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Pages
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import LandingPage from './components/LandingPage'; // We'll move the landing page to its own component

// Import Components
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute'; // We'll create this for a better UX

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
       
      </Route>
    </Routes>
  );
}

export default App;