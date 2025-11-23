import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut, Scissors } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };
  
  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };
  
  // Header styles based on scroll position
  const headerClasses = `fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
    isScrolled 
      ? 'bg-white shadow-md py-2' 
      : 'bg-transparent py-4'
  }`;
  
  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center text-2xl font-bold text-pink-600"
            onClick={closeMobileMenu}
          >
            <Scissors className="mr-2" />
            <span>BeautyBook</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                {user?.userType === 'customer' && (
                  <>
                    <Link 
                      to="/center-type" 
                      className="text-gray-700 hover:text-pink-600 transition-colors"
                    >
                      Book Now
                    </Link>
                    <Link 
                      to="/customer/dashboard" 
                      className="text-gray-700 hover:text-pink-600 transition-colors"
                    >
                      My Bookings
                    </Link>
                  </>
                )}
                
                {user?.userType === 'business' && (
                  <>
                    <Link 
                      to="/business/dashboard" 
                      className="text-gray-700 hover:text-pink-600 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      to="/business/bookings" 
                      className="text-gray-700 hover:text-pink-600 transition-colors"
                    >
                      Bookings
                    </Link>
                  </>
                )}
                
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    icon={<LogOut size={16} />}
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link 
                  to="/auth/login" 
                  className="text-gray-700 hover:text-pink-600 transition-colors"
                >
                  Log in
                </Link>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => navigate('/auth/user-type')}
                >
                  Sign up
                </Button>
              </>
            )}
          </nav>
          
          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 p-2"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white pt-16">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {isAuthenticated ? (
              <>
                <div className="p-4 bg-gray-50 rounded-lg mb-2 flex items-center">
                  <User className="mr-2 text-gray-600" size={20} />
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                </div>
                
                {user?.userType === 'customer' && (
                  <>
                    <Link 
                      to="/center-type" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Book Now
                    </Link>
                    <Link 
                      to="/customer/dashboard" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      My Bookings
                    </Link>
                  </>
                )}
                
                {user?.userType === 'business' && (
                  <>
                    <Link 
                      to="/business/dashboard" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Dashboard
                    </Link>
                    <Link 
                      to="/business/services" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Services
                    </Link>
                    <Link 
                      to="/business/staff" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Staff
                    </Link>
                    <Link 
                      to="/business/bookings" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Bookings
                    </Link>
                    <Link 
                      to="/business/profile" 
                      className="p-3 hover:bg-gray-100 rounded-lg"
                      onClick={closeMobileMenu}
                    >
                      Profile
                    </Link>
                  </>
                )}
                
                <button 
                  className="flex items-center p-3 text-red-600 hover:bg-red-50 rounded-lg"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2" size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/auth/login" 
                  className="p-3 hover:bg-gray-100 rounded-lg"
                  onClick={closeMobileMenu}
                >
                  Log in
                </Link>
                <Link 
                  to="/auth/user-type" 
                  className="p-3 bg-pink-500 text-white rounded-lg text-center"
                  onClick={closeMobileMenu}
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;