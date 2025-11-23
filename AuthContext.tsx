import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserType = 'customer' | 'business' | null;

interface AuthUser {
  id: string;
  email: string;
  name: string;
  userType: UserType;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  userType: UserType;
  login: (email: string, otp: string, userType: UserType) => Promise<void>;
  signupCustomer: (customerData: any) => Promise<void>;
  signupBusiness: (businessData: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);
  
  const login = async (email: string, otp: string, userType: UserType): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      const mockUser: AuthUser = {
        id: `user-${Math.random().toString(36).substr(2, 9)}`,
        email,
        name: email.split('@')[0],
        userType
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  const signupCustomer = async (customerData: any): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful signup
      const mockUser: AuthUser = {
        id: `customer-${Math.random().toString(36).substr(2, 9)}`,
        email: customerData.email,
        name: `${customerData.firstName} ${customerData.lastName || ''}`.trim(),
        userType: 'customer'
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (error) {
      console.error('Customer signup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  const signupBusiness = async (businessData: any): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful signup
      const mockUser: AuthUser = {
        id: `business-${Math.random().toString(36).substr(2, 9)}`,
        email: businessData.email,
        name: businessData.shopName,
        userType: 'business'
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (error) {
      console.error('Business signup error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  const logout = (): void => {
    setUser(null);
    localStorage.removeItem('user');
  };
  
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        userType: user?.userType || null,
        login,
        signupCustomer,
        signupBusiness,
        logout,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};