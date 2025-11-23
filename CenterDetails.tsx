import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, Calendar, Phone, Mail, Globe, ChevronDown, ChevronUp, User } from 'lucide-react';
import Button from '../components/common/Button';
import { useNotification } from '../contexts/NotificationContext';
import { mockCenters, Center } from '../data/mockData';

const CenterDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  
  const [center, setCenter] = useState<Center | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'services' | 'staff' | 'reviews'>('services');
  const [expandedServices, setExpandedServices] = useState<string[]>([]);
  
  useEffect(() => {
    if (id) {
      // Simulate API call
      setTimeout(() => {
        const foundCenter = mockCenters.find(c => c.id === id);
        setCenter(foundCenter || null);
        setLoading(false);
      }, 500);
    }
  }, [id]);
  
  const toggleServiceExpand = (serviceId: string) => {
    setExpandedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };
  
  const handleBookNow = () => {
    if (!center) return;
    navigate(`/booking/${center.id}`);
  };
  
  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading center details...</p>
        </div>
      </div>
    );
  }
  
  if (!center) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Center Not Found</h1>
            <p className="text-gray-600 mb-6">
              We couldn't find the beauty center you're looking for.
            </p>
            <Button 
              onClick={() => navigate('/search')}
            >
              Back to Search
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto">
        {/* Hero Section */}
        <div className="relative h-64 md:h-80 w-full rounded-xl overflow-hidden mb-6">
          <img 
            src={center.image}
            alt={center.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-6 w-full">
              <span className="inline-block bg-white text-pink-600 text-sm font-medium px-2 py-1 rounded mb-2">
                {center.type.charAt(0).toUpperCase() + center.type.slice(1)}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold text-white">{center.name}</h1>
              <div className="flex items-center mt-2">
                <MapPin size={16} className="text-white/80 mr-1" />
                <p className="text-white/80 text-sm">{center.location}</p>
                <div className="flex items-center ml-4 bg-green-500/20 text-green-400 px-2 py-0.5 rounded">
                  <Star size={14} className="mr-1" /> {center.rating}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">About</h2>
              <p className="text-gray-700 mb-6">{center.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <Clock className="text-pink-500 mr-2 mt-0.5" size={18} />
                  <div>
                    <h3 className="font-medium text-gray-900">Opening Hours</h3>
                    <p className="text-gray-600 text-sm">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-600 text-sm">Sunday: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-pink-500 mr-2 mt-0.5" size={18} />
                  <div>
                    <h3 className="font-medium text-gray-900">Contact</h3>
                    <p className="text-gray-600 text-sm">+91 9876543210</p>
                    <p className="text-gray-600 text-sm">info@example.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  className={`flex-1 py-3 px-4 text-center font-medium ${
                    activeTab === 'services'
                      ? 'text-pink-600 border-b-2 border-pink-500'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  onClick={() => setActiveTab('services')}
                >
                  Services
                </button>
                <button
                  className={`flex-1 py-3 px-4 text-center font-medium ${
                    activeTab === 'staff'
                      ? 'text-pink-600 border-b-2 border-pink-500'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  onClick={() => setActiveTab('staff')}
                >
                  Staff
                </button>
                <button
                  className={`flex-1 py-3 px-4 text-center font-medium ${
                    activeTab === 'reviews'
                      ? 'text-pink-600 border-b-2 border-pink-500'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews
                </button>
              </div>
              
              <div className="p-6">
                {/* Services Tab */}
                {activeTab === 'services' && (
                  <div className="space-y-4">
                    <h2 className="text-lg font-semibold mb-4">Available Services</h2>
                    
                    {center.services.map(service => (
                      <div 
                        key={service.id}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                      >
                        <div 
                          className={`p-4 flex justify-between items-center cursor-pointer ${
                            expandedServices.includes(service.id) ? 'bg-gray-50' : 'bg-white'
                          }`}
                          onClick={() => toggleServiceExpand(service.id)}
                        >
                          <div>
                            <h3 className="font-medium text-gray-900">{service.name}</h3>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <Clock size={14} className="mr-1" />
                              <span>{service.duration} min</span>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <p className="font-semibold text-gray-900 mr-3">₹{service.price}</p>
                            {expandedServices.includes(service.id) ? (
                              <ChevronUp size={20} className="text-gray-400" />
                            ) : (
                              <ChevronDown size={20} className="text-gray-400" />
                            )}
                          </div>
                        </div>
                        
                        {expandedServices.includes(service.id) && (
                          <div className="p-4 border-t border-gray-200 bg-white">
                            <p className="text-gray-700 mb-4">{service.description}</p>
                            <Button
                              size="sm"
                              onClick={() => {
                                navigate(`/booking/${center.id}`, {
                                  state: { selectedServiceId: service.id }
                                });
                              }}
                            >
                              Book Now
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Staff Tab */}
                {activeTab === 'staff' && (
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Our Staff</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {center.staff.map(staffMember => (
                        <div 
                          key={staffMember.id}
                          className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                        >
                          <div className="h-48 overflow-hidden">
                            <img 
                              src={staffMember.photo}
                              alt={staffMember.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2">{staffMember.name}</h3>
                            <div className="mb-3">
                              <p className="text-sm text-gray-600 font-medium">Specialties:</p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {staffMember.specialties.map((specialty, index) => (
                                  <span 
                                    key={index}
                                    className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded"
                                  >
                                    {specialty}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              fullWidth
                              onClick={() => {
                                navigate(`/booking/${center.id}`, {
                                  state: { selectedStaffId: staffMember.id }
                                });
                              }}
                            >
                              Book with {staffMember.name.split(' ')[0]}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-lg font-semibold">Customer Reviews</h2>
                      <div className="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded">
                        <Star size={16} className="mr-1 text-yellow-500" fill="#EAB308" />
                        <span className="font-medium">{center.rating}</span>
                        <span className="text-sm text-gray-600 ml-1">(42 reviews)</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {/* Sample reviews - in a real app, these would come from the API */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                              <User size={20} className="text-gray-500" />
                            </div>
                            <div>
                              <h4 className="font-medium">Priya M.</h4>
                              <p className="text-sm text-gray-500">2 weeks ago</p>
                            </div>
                          </div>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map(star => (
                              <Star 
                                key={star}
                                size={16} 
                                className={`${star <= 5 ? 'text-yellow-500' : 'text-gray-300'}`}
                                fill={star <= 5 ? '#EAB308' : 'none'}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">
                          Amazing experience! The staff was very professional and the service was exactly what I needed. Will definitely come back again.
                        </p>
                      </div>
                      
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                              <User size={20} className="text-gray-500" />
                            </div>
                            <div>
                              <h4 className="font-medium">Rahul K.</h4>
                              <p className="text-sm text-gray-500">1 month ago</p>
                            </div>
                          </div>
                          <div className="flex">
                            {[1, 2, 3, 4].map(star => (
                              <Star 
                                key={star}
                                size={16} 
                                className={`${star <= 4 ? 'text-yellow-500' : 'text-gray-300'}`}
                                fill={star <= 4 ? '#EAB308' : 'none'}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">
                          Good service but had to wait a bit even though I had a reservation. The results were great though.
                        </p>
                      </div>
                      
                      <div className="text-center mt-6">
                        <Button variant="ghost">
                          View All Reviews
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="w-full md:w-80">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Book an Appointment</h2>
              
              <div className="mb-6">
                <p className="text-gray-700 mb-2">Select a service and book your appointment with {center.name}.</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li className="flex items-center">
                    <Calendar size={16} className="text-pink-500 mr-2" />
                    Choose date & time
                  </li>
                  <li className="flex items-center">
                    <User size={16} className="text-pink-500 mr-2" />
                    Select staff member (optional)
                  </li>
                </ul>
              </div>
              
              <Button
                fullWidth
                onClick={handleBookNow}
              >
                Book Now
              </Button>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2">Contact Information</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-gray-700">
                    <Phone size={16} className="text-pink-500 mr-2" />
                    +91 9876543210
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Mail size={16} className="text-pink-500 mr-2" />
                    info@example.com
                  </li>
                  <li className="flex items-center text-gray-700">
                    <Globe size={16} className="text-pink-500 mr-2" />
                    www.example.com
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CenterDetails;