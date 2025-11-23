import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Sparkles, Clock } from 'lucide-react';
import Button from '../components/common/Button';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, userType } = useAuth();
  
  const handleGetStarted = () => {
    if (isAuthenticated) {
      if (userType === 'customer') {
        navigate('/center-type');
      } else {
        navigate('/business/dashboard');
      }
    } else {
      navigate('/auth/user-type');
    }
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="text-pink-600">Beauty</span> Services at Your Fingertips
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Book salon, spa, and beauty parlor appointments instantly. Find the perfect service for your beauty needs with our easy-to-use platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => navigate('/auth/login')}
            >
              Log In
            </Button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Find Services</h3>
              <p className="text-gray-600">
                Discover salons, spas, and beauty centers near you
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Book Instantly</h3>
              <p className="text-gray-600">
                Schedule appointments with your preferred staff
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Enjoy Services</h3>
              <p className="text-gray-600">
                Relax and enjoy professional beauty treatments
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose BeautyBook?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform makes beauty service booking simple, convenient, and efficient
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Clock className="text-pink-500 mb-4" size={24} />
              <h3 className="text-xl font-semibold mb-2">Save Time</h3>
              <p className="text-gray-600">
                Book appointments anytime, anywhere without phone calls
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Search className="text-pink-500 mb-4" size={24} />
              <h3 className="text-xl font-semibold mb-2">Easy Discovery</h3>
              <p className="text-gray-600">
                Find and compare services based on reviews and ratings
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Calendar className="text-pink-500 mb-4" size={24} />
              <h3 className="text-xl font-semibold mb-2">Real-time Availability</h3>
              <p className="text-gray-600">
                See available time slots and book instantly
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <Sparkles className="text-pink-500 mb-4" size={24} />
              <h3 className="text-xl font-semibold mb-2">Quality Services</h3>
              <p className="text-gray-600">
                Connect with top-rated beauty professionals
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied customers who book beauty services through BeautyBook.
          </p>
          <Button 
            variant="outline" 
            size="lg"
            className="text-white border-white hover:bg-white hover:text-pink-600"
            onClick={handleGetStarted}
          >
            Book Your First Appointment
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;