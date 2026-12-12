import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicPortfolio from './pages/PublicPortfolio';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminHomepage from './pages/admin/AdminHomepage';
import AdminAbout from './pages/admin/AdminAbout';
import AdminProjects from './pages/admin/AdminProjects';
import AdminExperience from './pages/admin/AdminExperience';
import AdminResearch from './pages/admin/AdminResearch';
import AdminResume from './pages/admin/AdminResume';
import AdminContact from './pages/admin/AdminContact';
import AdminAppearance from './pages/admin/AdminAppearance';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website (no admin links or controls) */}
            <Route path="/" element={<PublicPortfolio />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />

            {/* Separate Admin Login */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/login" element={<Navigate to="/admin" replace />} />

            {/* Protected Admin Dashboard */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminOverview />} />
              <Route path="homepage" element={<AdminHomepage />} />
              <Route path="about" element={<AdminAbout />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="experience" element={<AdminExperience />} />
              <Route path="research" element={<AdminResearch />} />
              <Route path="resume" element={<AdminResume />} />
              <Route path="contact" element={<AdminContact />} />
              <Route path="appearance" element={<AdminAppearance />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}
