import React, { useState } from 'react';
import { Calendar, Clock, User, DollarSign, TrendingUp, Scissors, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import { mockBusinessBookings } from '../../data/mockData';

const BusinessDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [todayBookings, setTodayBookings] = useState(mockBusinessBookings.slice(0, 2));
  
  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];
  
  // Calculate total earnings from bookings
  const totalEarnings = mockBusinessBookings.reduce((sum, booking) => sum + booking.price, 0);
  
  // Calculate stats
  const stats = {
    totalBookings: mockBusinessBookings.length,
    totalCustomers: 3, // Mocked value
    upcomingBookings: mockBusinessBookings.filter(b => b.date >= today).length,
    completedBookings: mockBusinessBookings.filter(b => b.status === 'completed').length
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Business Dashboard</h1>
          <div>
            <Button 
              onClick={() => navigate('/business/bookings')}
            >
              View All Bookings
            </Button>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Bookings</h3>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Calendar className="text-green-600 h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-bold">{stats.totalBookings}</p>
            <p className="text-sm text-gray-500 mt-1">{stats.upcomingBookings} upcoming</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Customers</h3>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="text-purple-600 h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-bold">{stats.totalCustomers}</p>
            <p className="text-sm text-gray-500 mt-1">Last 30 days</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Earnings</h3>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <DollarSign className="text-blue-600 h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-bold">₹{totalEarnings}</p>
            <p className="text-sm text-gray-500 mt-1">All time</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Completed Services</h3>
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                <Scissors className="text-pink-600 h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-bold">{stats.completedBookings}</p>
            <p className="text-sm text-gray-500 mt-1">Customer satisfaction: 4.8/5</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Bookings */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Today's Appointments</h2>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/business/bookings')}
                >
                  View All
                </Button>
              </div>
            </div>
            
            <div>
              {todayBookings.length > 0 ? (
                todayBookings.map(booking => (
                  <div 
                    key={booking.id}
                    className="p-4 border-b border-gray-200 hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{booking.serviceName}</h3>
                        <div className="flex items-center mt-1 text-gray-500 text-sm">
                          <Clock size={14} className="mr-1" />
                          {booking.timeSlot.startTime} - {booking.timeSlot.endTime}
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="text-sm font-medium text-gray-900">₹{booking.price}</div>
                        <div className="mt-1 flex items-center">
                          <div className="bg-gray-100 rounded-full w-6 h-6 flex items-center justify-center mr-1">
                            <User size={12} />
                          </div>
                          <span className="text-sm text-gray-500">Customer Name</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Staff:</span> {booking.staffName}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <p className="text-gray-500 mb-2">No appointments scheduled for today.</p>
                  <p className="text-sm text-gray-400">Your upcoming appointments will appear here.</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-4">
                <Button 
                  fullWidth
                  onClick={() => navigate('/business/services')}
                >
                  Manage Services
                </Button>
                <Button 
                  fullWidth 
                  variant="outline"
                  onClick={() => navigate('/business/staff')}
                >
                  Manage Staff
                </Button>
                <Button 
                  fullWidth 
                  variant="outline"
                  onClick={() => navigate('/business/profile')}
                >
                  Edit Business Profile
                </Button>
              </div>
            </div>
            
            {/* Revenue Chart */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Revenue</h2>
                  <div className="text-sm text-gray-500">Last 7 days</div>
                </div>
              </div>
              <div className="p-6">
                <div className="h-40 flex items-end justify-between">
                  {/* Sample chart bars */}
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-12 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Mon</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-28 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Tue</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-16 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Wed</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-32 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Thu</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-24 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Fri</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-20 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Sat</div>
                  </div>
                  <div className="flex flex-col items-center w-full">
                    <div className="bg-pink-500 h-8 w-full rounded-t-sm"></div>
                    <div className="text-xs mt-1 text-gray-500">Sun</div>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500">Total Weekly Revenue</p>
                    <p className="text-xl font-bold">₹12,500</p>
                  </div>
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    <TrendingUp size={16} className="mr-1" />
                    +15% vs last week
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;