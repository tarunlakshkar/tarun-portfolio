import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PublicPortfolio from './pages/PublicPortfolio';
import FirebaseTest from './components/FirebaseTest';
import { AuthProvider, ProtectedRoute, PublicOnlyRoute } from './admin/context/AuthContext';
import AdminLayout from './admin/layouts/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import Dashboard from './admin/pages/Dashboard';
import Messages from './admin/pages/Messages';

/**
 * Main Application Routing Component
 * - Serves public portfolio at "/"
 * - Provides protected, modular Admin Atelier at "/admin/*"
 */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Portfolio Route */}
          <Route path="/" element={<PublicPortfolio />} />

          {/* Temporary Isolated Firebase Auth + RTDB Test Route */}
          <Route path="/firebase-test" element={<FirebaseTest />} />

          {/* Admin Authentication Route */}
          <Route
            path="/admin/login"
            element={
              <PublicOnlyRoute>
                <AdminLogin />
              </PublicOnlyRoute>
            }
          />

          {/* Root Admin Redirect */}
          <Route
            path="/admin"
            element={<Navigate to="/admin/dashboard" replace />}
          />

          {/* Protected Admin Management Portal */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
