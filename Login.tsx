import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Key, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [userType, setUserType] = useState<'customer' | 'business'>('customer');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addNotification } = useNotification();
  
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      addNotification('error', 'Please enter your email address');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call to send OTP
      await new Promise(resolve => setTimeout(resolve, 1500));
      setOtpSent(true);
      addNotification('success', 'OTP sent to your email');
    } catch (error) {
      addNotification('error', 'Failed to send OTP. Please try again.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otp) {
      addNotification('error', 'Please enter the OTP');
      return;
    }
    
    setIsLoading(true);
    
    try {
      await login(email, otp, userType);
      addNotification('success', 'Login successful');
      
      // Redirect based on user type
      if (userType === 'customer') {
        navigate('/center-type');
      } else {
        navigate('/business/dashboard');
      }
    } catch (error) {
      addNotification('error', 'Login failed. Please try again.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-8">
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Log in to continue to BeautyBook
          </p>
          
          <div className="flex rounded-md overflow-hidden border border-gray-300 mb-6">
            <button
              className={`flex-1 py-2 text-center font-medium ${
                userType === 'customer'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setUserType('customer')}
            >
              Customer
            </button>
            <button
              className={`flex-1 py-2 text-center font-medium ${
                userType === 'business'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
              onClick={() => setUserType('business')}
            >
              Business
            </button>
          </div>
          
          {!otpSent ? (
            <form onSubmit={handleSendOtp}>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
                icon={<ArrowRight size={18} />}
                iconPosition="right"
              >
                Send OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-1">
                  Enter OTP
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Key size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="otp"
                    type="text"
                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="Enter OTP sent to your email"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  OTP sent to {email}.{' '}
                  <button 
                    type="button"
                    className="text-pink-600 hover:underline"
                    onClick={() => setOtpSent(false)}
                  >
                    Change email
                  </button>
                </p>
              </div>
              
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
              >
                Log In
              </Button>
            </form>
          )}
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/auth/user-type" className="text-pink-600 font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;