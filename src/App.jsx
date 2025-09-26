import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ThemeProvider } from './context/ThemeContext';
import { ReviewsProvider } from './context/ReviewsContext';
import { WaitlistProvider } from './context/WaitlistContext';
import ProtectedRoute from './components/ui/ProtectedRoute';
import Layout from './components/ui/Layout';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';

// Attendee pages
import EventListings from './pages/attendee/EventListings';
import EventDetails from './pages/attendee/EventDetails';
import EventCalendar from './pages/attendee/EventCalendar';
import UserDashboard from './pages/attendee/UserDashboard';
import BookingConfirmation from './pages/attendee/BookingConfirmation';
import NotificationPreferences from './pages/attendee/NotificationPreferences';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import EventManagement from './pages/admin/EventManagement';
import UserManagement from './pages/admin/UserManagement';
import Analytics from './pages/admin/Analytics';

// Loading component
import LoadingSpinner from './components/ui/LoadingSpinner';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <ReviewsProvider>
            <WaitlistProvider>
              <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
              <Routes>
                {/* Public routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected routes with layout */}
                <Route
                  path="/*"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <Routes>
                          {/* Default redirect */}
                          <Route path="/" element={<Navigate to="/events" replace />} />

                        {/* Attendee routes */}
                        <Route path="/events" element={<EventListings />} />
                        <Route path="/events/:id" element={<EventDetails />} />
                        <Route path="/calendar" element={<EventCalendar />} />
                        <Route path="/dashboard" element={<UserDashboard />} />
                        <Route path="/notifications" element={<NotificationPreferences />} />
                        <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />

                          {/* Admin routes */}
                          <Route
                            path="/admin"
                            element={
                              <ProtectedRoute requiredRole="admin">
                                <Navigate to="/admin/dashboard" replace />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/dashboard"
                            element={
                              <ProtectedRoute requiredRole="admin">
                                <AdminDashboard />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/events"
                            element={
                              <ProtectedRoute requiredRole="admin">
                                <EventManagement />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/users"
                            element={
                              <ProtectedRoute requiredRole="admin">
                                <UserManagement />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/admin/analytics"
                            element={
                              <ProtectedRoute requiredRole="admin">
                                <Analytics />
                              </ProtectedRoute>
                            }
                          />

                          {/* 404 fallback */}
                          <Route path="*" element={<div className="p-8 text-center">Page not found</div>} />
                        </Routes>
                      </Layout>
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
              </Router>
            </WaitlistProvider>
          </ReviewsProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;