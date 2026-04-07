import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { AuthProvider, useAuth } from "contexts/AuthContext";

// Import pages
import Login from "pages/login";
import EventManagement from "pages/event-management";
import EventAnalytics from "pages/event-analytics";
import AttendeeRegistration from "pages/attendee-registration";
import EventCreationWizard from "pages/event-creation-wizard";
import ProfileSettings from "pages/profile-settings";
import NotFound from "pages/NotFound";

// Import role-based dashboards
import AdminDashboard from "pages/dashboard/AdminDashboard";
import OrganizerDashboard from "pages/dashboard/OrganizerDashboard";
import ManagerDashboard from "pages/dashboard/ManagerDashboard";
import UserDashboard from "pages/dashboard/UserDashboard";

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    // Redirect to their appropriate dashboard if they don't have access
    const dashboardPath = getDashboardPathByRole(user?.role);
    return <Navigate to={dashboardPath} replace />;
  }

  return children;
};

// Helper function to get dashboard path by role
const getDashboardPathByRole = (role) => {
  switch (role?.toLowerCase()) {
    case 'admin':
      return '/dashboard/admin';
    case 'event organizer':
      return '/dashboard/organizer';
    case 'event manager':
      return '/dashboard/manager';
    default:
      return '/dashboard/user';
  }
};

// Public Route Component (redirects authenticated users to their dashboard)
const PublicRoute = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    const dashboardPath = getDashboardPathByRole(user?.role);
    return <Navigate to={dashboardPath} replace />;
  }

  return children;
};

// Dashboard Redirect Component
const DashboardRedirect = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const dashboardPath = getDashboardPathByRole(user?.role);
  return <Navigate to={dashboardPath} replace />;
};

const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Public Routes */}
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />

            {/* Dashboard Routes - Role-based */}
            <Route 
              path="/dashboard/admin" 
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/organizer" 
              element={
                <ProtectedRoute allowedRoles={['Event Organizer']}>
                  <OrganizerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/manager" 
              element={
                <ProtectedRoute allowedRoles={['Event Manager']}>
                  <ManagerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/user" 
              element={
                <ProtectedRoute allowedRoles={['User']}>
                  <UserDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Default Dashboard Route */}
            <Route path="/dashboard" element={<DashboardRedirect />} />
            <Route path="/" element={<DashboardRedirect />} />

            {/* Feature Routes - Protected */}
            <Route 
              path="/event-management" 
              element={
                <ProtectedRoute allowedRoles={['Admin', 'Event Organizer', 'Event Manager']}>
                  <EventManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/event-analytics" 
              element={
                <ProtectedRoute allowedRoles={['Admin', 'Event Organizer', 'Event Manager']}>
                  <EventAnalytics />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/event-creation-wizard" 
              element={
                <ProtectedRoute allowedRoles={['Admin', 'Event Organizer']}>
                  <EventCreationWizard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/attendee-registration" 
              element={
                <ProtectedRoute>
                  <AttendeeRegistration />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile-settings" 
              element={
                <ProtectedRoute>
                  <ProfileSettings />
                </ProtectedRoute>
              } 
            />

            {/* Catch all route */}
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;