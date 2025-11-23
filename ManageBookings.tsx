import React, { useState } from 'react';
import { Calendar, Clock, User, Search, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../../components/common/Button';
import { useNotification } from '../../contexts/NotificationContext';
import { mockBusinessBookings } from '../../data/mockData';

const ManageBookings: React.FC = () => {
  const { addNotification } = useNotification();
  
  const [bookings, setBookings] = useState(mockBusinessBookings);
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [dateRange, setDateRange] = useState<{start: string; end: string}>({
    start: '',
    end: ''
  });
  
  // Filter bookings based on status and active tab
  const filteredBookings = bookings.filter(booking => {
    // Apply tab filter
    if (activeTab === 'upcoming') {
      if (booking.status !== 'confirmed') return false;
    } else if (activeTab === 'completed') {
      if (booking.status !== 'completed') return false;
    } else if (activeTab === 'cancelled') {
      if (booking.status !== 'cancelled') return false;
    }
    
    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      if (
        !booking.serviceName.toLowerCase().includes(searchLower) &&
        !booking.staffName.toLowerCase().includes(searchLower)
      ) {
        return false;
      }
    }
    
    // Apply date range filter
    if (dateRange.start && dateRange.end) {
      const bookingDate = new Date(booking.date);
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      
      if (bookingDate < startDate || bookingDate > endDate) {
        return false;
      }
    }
    
    return true;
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
  
  const handleCompleteBooking = (bookingId: string) => {
    // In a real app, this would be an API call
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: 'completed' } : booking
    );
    
    setBookings(updatedBookings);
    addNotification('success', 'Booking marked as completed');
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
          <h1 className="text-2xl font-bold text-gray-900">Manage Bookings</h1>
        </div>
        
        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                  placeholder="Search by service or staff name"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <Button
                variant="outline"
                size="sm"
                icon={<Filter size={16} />}
                onClick={() => setFilterOpen(!filterOpen)}
              >
                Filters
              </Button>
            </div>
          </div>
          
          {filterOpen && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
            </div>
          )}
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
          <button
            className={`py-2 px-4 whitespace-nowrap font-medium text-sm border-b-2 ${
              activeTab === 'all'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('all')}
          >
            All Bookings
          </button>
          <button
            className={`py-2 px-4 whitespace-nowrap font-medium text-sm border-b-2 ${
              activeTab === 'upcoming'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button
            className={`py-2 px-4 whitespace-nowrap font-medium text-sm border-b-2 ${
              activeTab === 'completed'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('completed')}
          >
            Completed
          </button>
          <button
            className={`py-2 px-4 whitespace-nowrap font-medium text-sm border-b-2 ${
              activeTab === 'cancelled'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('cancelled')}
          >
            Cancelled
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
                      <div className="flex items-center mt-1">
                        <div className="flex items-center text-gray-500 text-sm mr-3">
                          <User size={14} className="mr-1" />
                          <span>Customer Name</span>
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock size={14} className="mr-1" />
                          <span>{booking.timeSlot.startTime} - {booking.timeSlot.endTime}</span>
                        </div>
                      </div>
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
                  
                  <div className="flex flex-wrap items-center mt-2 text-sm">
                    <div className="flex items-center mr-4 mb-1">
                      <Calendar size={14} className="mr-1 text-gray-500" />
                      <span className="text-gray-700">{formatDate(booking.date)}</span>
                    </div>
                    <div className="flex items-center text-gray-700 font-medium mr-4 mb-1">
                      Staff: {booking.staffName}
                    </div>
                    <div className="text-gray-700 font-medium mb-1">
                      ₹{booking.price}
                    </div>
                  </div>
                </div>
                
                {expandedBooking === booking.id && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Customer Information</h4>
                        <div className="space-y-2">
                          <p className="text-gray-800"><span className="font-medium">Name:</span> John Doe</p>
                          <p className="text-gray-800"><span className="font-medium">Phone:</span> +91 9876543210</p>
                          <p className="text-gray-800"><span className="font-medium">Email:</span> customer@example.com</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Booking Notes</h4>
                        <p className="text-gray-700">No special notes for this booking.</p>
                      </div>
                    </div>
                    
                    {booking.status === 'confirmed' && (
                      <div className="flex space-x-2 mt-4">
                        <Button
                          size="sm"
                          onClick={() => handleCompleteBooking(booking.id)}
                        >
                          Mark as Completed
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
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <h3 className="text-xl font-medium text-gray-700 mb-2">No bookings found</h3>
            <p className="text-gray-600">
              {searchTerm || dateRange.start || dateRange.end
                ? "Try adjusting your search or filter criteria."
                : "You don't have any bookings in this category yet."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageBookings;