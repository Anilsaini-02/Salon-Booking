import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase } from 'lucide-react';

const UserTypeSelection: React.FC = () => {
  const navigate = useNavigate();
  
  const handleUserTypeSelection = (type: 'customer' | 'business') => {
    if (type === 'customer') {
      navigate('/auth/signup/customer');
    } else {
      navigate('/auth/signup/business');
    }
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Join BeautyBook
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Choose how you want to use our platform
        </p>
        
        <div className="space-y-4">
          <button
            onClick={() => handleUserTypeSelection('customer')}
            className="w-full flex items-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
              <User className="text-pink-600" size={24} />
            </div>
            <div className="ml-4 text-left">
              <h3 className="text-lg font-semibold text-gray-900">Join as a Customer</h3>
              <p className="text-gray-600">Book services at salons, spas, and beauty parlors</p>
            </div>
          </button>
          
          <button
            onClick={() => handleUserTypeSelection('business')}
            className="w-full flex items-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Briefcase className="text-purple-600" size={24} />
            </div>
            <div className="ml-4 text-left">
              <h3 className="text-lg font-semibold text-gray-900">Join as a Business</h3>
              <p className="text-gray-600">Register your salon, spa, or beauty parlor</p>
            </div>
          </button>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button 
              onClick={() => navigate('/auth/login')}
              className="text-pink-600 font-medium hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserTypeSelection;