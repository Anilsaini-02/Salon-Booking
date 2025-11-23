import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, UserType } from '../../contexts/AuthContext';
import LoadingSpinner from './LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  userType?: UserType;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  userType 
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  
  if (userType && user?.userType !== userType) {
    // Redirect to appropriate dashboard if logged in but wrong user type
    if (user?.userType === 'customer') {
      return <Navigate to="/customer/dashboard" replace />;
    }
    if (user?.userType === 'business') {
      return <Navigate to="/business/dashboard" replace />;
    }
    
    // Fallback
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

export default ProtectedRoute;