import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, MapPin, Filter, Star, X } from 'lucide-react';
import Button from '../components/common/Button';
import { useNotification } from '../contexts/NotificationContext';
import { mockCenters } from '../data/mockData';

const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  
  const initialType = searchParams.get('type') || '';
  const initialLocation = searchParams.get('location') || '';
  const initialService = searchParams.get('service') || '';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState(initialLocation);
  const [centerType, setCenterType] = useState(initialType);
  const [service, setService] = useState(initialService);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Get center data (would come from API in a real app)
  const [centers, setCenters] = useState(mockCenters);
  const [filteredCenters, setFilteredCenters] = useState(mockCenters);
  
  // Apply filters when component mounts or filters change
  useEffect(() => {
    applyFilters();
  }, [centerType, location, service, searchTerm]);
  
  const applyFilters = () => {
    let results = centers;
    
    // Filter by center type
    if (centerType) {
      results = results.filter(center => 
        center.type.toLowerCase() === centerType.toLowerCase()
      );
    }
    
    // Filter by location
    if (location) {
      results = results.filter(center => 
        center.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    
    // Filter by service
    if (service) {
      results = results.filter(center => 
        center.services.some(s => 
          s.name.toLowerCase().includes(service.toLowerCase())
        )
      );
    }
    
    // Filter by search term (matching name or description)
    if (searchTerm) {
      results = results.filter(center => 
        center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        center.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredCenters(results);
    
    // Update URL parameters
    const params: { [key: string]: string } = {};
    if (centerType) params.type = centerType;
    if (location) params.location = location;
    if (service) params.service = service;
    if (searchTerm) params.q = searchTerm;
    
    setSearchParams(params);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilters();
    
    // Close mobile filter if open
    if (isFilterOpen) {
      setIsFilterOpen(false);
    }
  };
  
  const clearFilters = () => {
    setCenterType('');
    setLocation('');
    setService('');
    setSearchTerm('');
    
    // Update URL
    setSearchParams({});
    
    // Show all centers
    setFilteredCenters(centers);
  };
  
  const handleCenterClick = (centerId: string) => {
    navigate(`/center/${centerId}`);
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Beauty Centers
        </h1>
        <p className="text-gray-600 mb-6">
          Find and book services at top-rated beauty centers
        </p>
        
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="Search by center name or service"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="lg:w-64">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="Enter location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="lg:hidden">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  icon={<Filter size={18} />}
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                >
                  Filters
                </Button>
              </div>
              
              <div className="hidden lg:block lg:w-auto">
                <Button type="submit">
                  Search
                </Button>
              </div>
            </div>
            
            {/* Mobile Filters */}
            {isFilterOpen && (
              <div className="lg:hidden bg-gray-50 p-4 rounded-lg space-y-3 relative">
                <button 
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                  onClick={() => setIsFilterOpen(false)}
                >
                  <X size={18} />
                </button>
                
                <h3 className="font-medium">Filters</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Center Type
                  </label>
                  <select
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    value={centerType}
                    onChange={(e) => setCenterType(e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="salon">Salon</option>
                    <option value="parlour">Beauty Parlour</option>
                    <option value="spa">Spa Center</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Type
                  </label>
                  <input
                    type="text"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="e.g., Haircut, Facial, Massage"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  />
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    type="button" 
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                  >
                    Clear All
                  </Button>
                  <Button 
                    type="submit" 
                    size="sm"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            )}
            
            {/* Desktop Filters */}
            <div className="hidden lg:flex justify-between items-center bg-gray-50 p-4 rounded-lg">
              <div className="flex space-x-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Center Type
                  </label>
                  <select
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    value={centerType}
                    onChange={(e) => setCenterType(e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="salon">Salon</option>
                    <option value="parlour">Beauty Parlour</option>
                    <option value="spa">Spa Center</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Type
                  </label>
                  <input
                    type="text"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                    placeholder="e.g., Haircut, Facial, Massage"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <Button 
                  type="button" 
                  variant="ghost"
                  onClick={clearFilters}
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          </form>
        </div>
        
        {/* Active Filters Display */}
        {(centerType || location || service) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {centerType && (
              <div className="bg-pink-100 text-pink-800 text-sm px-3 py-1 rounded-full flex items-center">
                Type: {centerType}
                <button 
                  className="ml-2 text-pink-600"
                  onClick={() => setCenterType('')}
                >
                  <X size={14} />
                </button>
              </div>
            )}
            
            {location && (
              <div className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full flex items-center">
                Location: {location}
                <button 
                  className="ml-2 text-purple-600"
                  onClick={() => setLocation('')}
                >
                  <X size={14} />
                </button>
              </div>
            )}
            
            {service && (
              <div className="bg-teal-100 text-teal-800 text-sm px-3 py-1 rounded-full flex items-center">
                Service: {service}
                <button 
                  className="ml-2 text-teal-600"
                  onClick={() => setService('')}
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        )}
        
        {/* Results */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              {filteredCenters.length} {filteredCenters.length === 1 ? 'result' : 'results'} found
            </h2>
            <div>
              <select 
                className="text-sm border-gray-300 rounded-md shadow-sm focus:border-pink-500 focus:ring-pink-500"
              >
                <option>Sort by: Recommended</option>
                <option>Highest Rated</option>
                <option>Nearest Location</option>
              </select>
            </div>
          </div>
          
          {filteredCenters.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCenters.map(center => (
                <div 
                  key={center.id}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleCenterClick(center.id)}
                >
                  <div className="relative h-48">
                    <img 
                      src={center.image} 
                      alt={center.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <span className="inline-block bg-white text-pink-600 text-xs font-medium px-2 py-1 rounded">
                        {center.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{center.name}</h3>
                      <div className="flex items-center bg-green-100 text-green-800 px-2 py-0.5 rounded text-sm">
                        <Star size={14} className="mr-1" /> {center.rating}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 flex items-center">
                      <MapPin size={14} className="mr-1 text-gray-400 flex-shrink-0" />
                      {center.location}
                    </p>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {center.description}
                    </p>
                    
                    <div className="border-t border-gray-100 pt-3 mt-3">
                      <p className="text-sm font-medium text-gray-700 mb-1">Popular services:</p>
                      <div className="flex flex-wrap gap-1">
                        {center.services.slice(0, 3).map((service, index) => (
                          <span 
                            key={index} 
                            className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded"
                          >
                            {service.name}
                          </span>
                        ))}
                        {center.services.length > 3 && (
                          <span className="text-xs text-gray-500 px-1 flex items-center">
                            +{center.services.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-600 mb-4">No beauty centers found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={clearFilters}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;