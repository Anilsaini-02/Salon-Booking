import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Check, X, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../../components/common/Button';
import { useNotification } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import { mockCustomerBookings } from '../../data/mockData';

const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  
  const [bookings, setBookings] = useState(mockCustomerBookings);
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  
  // Filter bookings based on status and active tab
  const filteredBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    const today = new Date();
    
    if (activeTab === 'upcoming') {
      return bookingDate >= today || booking.status === 'confirmed';
    } else {
      return bookingDate < today || booking.status === 'completed' || booking.status === 'cancelled';
    }
  });
  
  const toggleBookingExpand = (bookingId: string) => {
    setExpandedBooking(prev => prev === bookingId ? null : bookingId);
  };
  
  const handleCancelBooking = (bookingId: string) => {
    // In a real app, this would be an API call
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
    );
    
    setBookings(updatedBookings);
    addNotification('success', 'Booking cancelled successfully');
  };
  
  const handleReschedule = (bookingId: string) => {
    // Navigate to booking flow with pre-filled data
    const booking = bookings.find(b => b.id === bookingId);
    
    if (booking) {
      navigate(`/booking/${booking.centerId}`);
    }
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <Button
            onClick={() => navigate('/center-type')}
          >
            Book New Appointment
          </Button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={`py-2 px-4 font-medium text-sm border-b-2 ${
              activeTab === 'upcoming'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button
            className={`py-2 px-4 font-medium text-sm border-b-2 ${
              activeTab === 'past'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('past')}
          >
            Past
          </button>
        </div>
        
        {/* Bookings list */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map(booking => (
              <div 
                key={booking.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <div 
                  className="p-4 cursor-pointer"
                  onClick={() => toggleBookingExpand(booking.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{booking.serviceName}</h3>
                      <p className="text-gray-600">{booking.centerName}</p>
                    </div>
                    <div className="flex items-center">
                      <div className={`px-2 py-1 rounded text-sm font-medium ${
                        booking.status === 'confirmed' 
                          ? 'bg-green-100 text-green-800' 
                          : booking.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                      <button className="ml-2 text-gray-400">
                        {expandedBooking === booking.id ? (
                          <ChevronUp size={20} />
                        ) : (
                          <ChevronDown size={20} />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center mt-2 text-sm text-gray-600">
                    <div className="flex items-center mr-4 mb-1">
                      <Calendar size={14} className="mr-1" />
                      {formatDate(booking.date)}
                    </div>
                    <div className="flex items-center mr-4 mb-1">
                      <Clock size={14} className="mr-1" />
                      {booking.timeSlot.startTime} - {booking.timeSlot.endTime}
                    </div>
                  </div>
                </div>
                
                {expandedBooking === booking.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Booking Details</h4>
                        <div className="space-y-2">
                          <div className="flex items-start">
                            <MapPin size={16} className="text-gray-500 mr-2 mt-0.5" />
                            <p className="text-gray-800">Location details will appear here</p>
                          </div>
                          <div className="flex items-start">
                            <Calendar size={16} className="text-gray-500 mr-2 mt-0.5" />
                            <p className="text-gray-800">{formatDate(booking.date)}</p>
                          </div>
                          <div className="flex items-start">
                            <Clock size={16} className="text-gray-500 mr-2 mt-0.5" />
                            <p className="text-gray-800">{booking.timeSlot.startTime} - {booking.timeSlot.endTime}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Service Information</h4>
                        <div className="space-y-2">
                          <p className="text-gray-800"><span className="font-medium">Service:</span> {booking.serviceName}</p>
                          <p className="text-gray-800"><span className="font-medium">Staff:</span> {booking.staffName}</p>
                          <p className="text-gray-800"><span className="font-medium">Price:</span> ₹{booking.price}</p>
                        </div>
                      </div>
                    </div>
                    
                    {booking.status === 'confirmed' && (
                      <div className="flex space-x-2 mt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReschedule(booking.id)}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel Booking
                        </Button>
                      </div>
                    )}
                    
                    {booking.status === 'completed' && (
                      <div className="mt-4">
                        <Button
                          variant="outline"
                          size="sm"
                        >
                          Write a Review
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <h3 className="text-xl font-medium text-gray-700 mb-2">No {activeTab} bookings</h3>
            <p className="text-gray-600 mb-6">
              {activeTab === 'upcoming'
                ? "You don't have any upcoming appointments."
                : "You don't have any past appointments."
              }
            </p>
            {activeTab === 'upcoming' && (
              <Button
                onClick={() => navigate('/center-type')}
              >
                Book New Appointment
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;