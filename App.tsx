import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import CustomerSignup from './pages/auth/CustomerSignup';
import BusinessSignup from './pages/auth/BusinessSignup';
import UserTypeSelection from './pages/auth/UserTypeSelection';
import CenterTypeSelection from './pages/CenterTypeSelection';
import SearchResults from './pages/SearchResults';
import CenterDetails from './pages/CenterDetails';
import BookingFlow from './pages/booking/BookingFlow';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import BusinessDashboard from './pages/business/BusinessDashboard';
import BusinessProfile from './pages/business/BusinessProfile';
import ManageServices from './pages/business/ManageServices';
import ManageStaff from './pages/business/ManageStaff';
import ManageBookings from './pages/business/ManageBookings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="auth">
                <Route path="user-type" element={<UserTypeSelection />} />
                <Route path="login" element={<Login />} />
                <Route path="signup/customer" element={<CustomerSignup />} />
                <Route path="signup/business" element={<BusinessSignup />} />
              </Route>
              
              {/* Customer Routes */}
              <Route path="center-type" element={
                <ProtectedRoute userType="customer">
                  <CenterTypeSelection />
                </ProtectedRoute>
              } />
              <Route path="search" element={
                <ProtectedRoute userType="customer">
                  <SearchResults />
                </ProtectedRoute>
              } />
              <Route path="center/:id" element={
                <ProtectedRoute userType="customer">
                  <CenterDetails />
                </ProtectedRoute>
              } />
              <Route path="booking/:centerId" element={
                <ProtectedRoute userType="customer">
                  <BookingFlow />
                </ProtectedRoute>
              } />
              <Route path="customer/dashboard" element={
                <ProtectedRoute userType="customer">
                  <CustomerDashboard />
                </ProtectedRoute>
              } />
              
              {/* Business Owner Routes */}
              <Route path="business">
                <Route path="dashboard" element={
                  <ProtectedRoute userType="business">
                    <BusinessDashboard />
                  </ProtectedRoute>
                } />
                <Route path="profile" element={
                  <ProtectedRoute userType="business">
                    <BusinessProfile />
                  </ProtectedRoute>
                } />
                <Route path="services" element={
                  <ProtectedRoute userType="business">
                    <ManageServices />
                  </ProtectedRoute>
                } />
                <Route path="staff" element={
                  <ProtectedRoute userType="business">
                    <ManageStaff />
                  </ProtectedRoute>
                } />
                <Route path="bookings" element={
                  <ProtectedRoute userType="business">
                    <ManageBookings />
                  </ProtectedRoute>
                } />
              </Route>
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;