import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, Mail, Key, Camera, Plus, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

interface StaffMember {
  id: string;
  name: string;
  photo: string | null;
}

interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
}

const BusinessSignup: React.FC = () => {
  const [formData, setFormData] = useState({
    shopName: '',
    shopPhoto: null as string | null,
    address: '',
    pinCode: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [services, setServices] = useState<Service[]>([
    { id: '1', name: '', price: '', duration: '' }
  ]);
  
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    { id: '1', name: '', photo: null }
  ]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  
  const navigate = useNavigate();
  const { signupBusiness } = useAuth();
  const { addNotification } = useNotification();
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleShopPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          setFormData(prev => ({ ...prev, shopPhoto: event.target?.result as string }));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleServiceChange = (id: string, field: keyof Service, value: string) => {
    setServices(prev => 
      prev.map(service => 
        service.id === id ? { ...service, [field]: value } : service
      )
    );
  };
  
  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      name: '',
      price: '',
      duration: ''
    };
    setServices(prev => [...prev, newService]);
  };
  
  const removeService = (id: string) => {
    if (services.length > 1) {
      setServices(prev => prev.filter(service => service.id !== id));
    }
  };
  
  const handleStaffChange = (id: string, name: string) => {
    setStaffMembers(prev => 
      prev.map(staff => 
        staff.id === id ? { ...staff, name } : staff
      )
    );
  };
  
  const handleStaffPhotoUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          setStaffMembers(prev => 
            prev.map(staff => 
              staff.id === id ? { ...staff, photo: event.target?.result as string } : staff
            )
          );
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const addStaffMember = () => {
    const newStaff: StaffMember = {
      id: Date.now().toString(),
      name: '',
      photo: null
    };
    setStaffMembers(prev => [...prev, newStaff]);
  };
  
  const removeStaffMember = (id: string) => {
    if (staffMembers.length > 1) {
      setStaffMembers(prev => prev.filter(staff => staff.id !== id));
    }
  };
  
  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };
  
  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      addNotification('error', 'Passwords do not match');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Combine all data
      const businessData = {
        ...formData,
        services,
        staffMembers
      };
      
      await signupBusiness(businessData);
      addNotification('success', 'Business account created successfully');
      navigate('/business/dashboard');
    } catch (error) {
      addNotification('error', 'Failed to create account. Please try again.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-8">
          <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
            Register Your Business
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Join BeautyBook to grow your business
          </p>
          
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex-1">
              <div className={`h-2 rounded-l-full ${step >= 1 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            </div>
            <div className="flex-shrink-0 mx-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 1 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                1
              </div>
            </div>
            <div className="flex-1">
              <div className={`h-2 ${step >= 2 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            </div>
            <div className="flex-shrink-0 mx-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 2 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                2
              </div>
            </div>
            <div className="flex-1">
              <div className={`h-2 ${step >= 3 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            </div>
            <div className="flex-shrink-0 mx-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 3 ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                3
              </div>
            </div>
            <div className="flex-1">
              <div className={`h-2 rounded-r-full ${step >= 3 ? 'bg-pink-500' : 'bg-gray-200'}`}></div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold mb-4">Business Information</h2>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label htmlFor="shopName" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Name*
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Briefcase size={18} className="text-gray-400" />
                      </div>
                      <input
                        id="shopName"
                        name="shopName"
                        type="text"
                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        placeholder="Enter your business name"
                        value={formData.shopName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Photo
                    </label>
                    <div className="flex items-center space-x-4">
                      <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden">
                        {formData.shopPhoto ? (
                          <img 
                            src={formData.shopPhoto} 
                            alt="Shop" 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Camera size={24} className="text-gray-400" />
                        )}
                      </div>
                      <div>
                        <label className="block">
                          <span className="sr-only">Choose a shop photo</span>
                          <input 
                            type="file" 
                            className="block w-full text-sm text-gray-500
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-full file:border-0
                              file:text-sm file:font-semibold
                              file:bg-pink-50 file:text-pink-700
                              hover:file:bg-pink-100"
                            accept="image/*"
                            onChange={handleShopPhotoUpload}
                          />
                        </label>
                        <p className="mt-1 text-xs text-gray-500">
                          Upload a high-quality image of your business
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Address*
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin size={18} className="text-gray-400" />
                      </div>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        placeholder="Enter your business address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700 mb-1">
                      Pin Code*
                    </label>
                    <input
                      id="pinCode"
                      name="pinCode"
                      type="text"
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                      placeholder="Enter your pin code"
                      value={formData.pinCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={handleNextStep}
                  >
                    Next: Services
                  </Button>
                </div>
              </div>
            )}
            
            {/* Step 2: Services */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold mb-4">Services Offered</h2>
                <p className="text-gray-600 mb-4">Add the services you provide at your business</p>
                
                <div className="space-y-4 mb-6">
                  {services.map((service, index) => (
                    <div key={service.id} className="bg-gray-50 p-4 rounded-lg relative">
                      <h3 className="font-medium mb-2">Service #{index + 1}</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="md:col-span-2">
                          <label htmlFor={`service-name-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                            Service Name*
                          </label>
                          <input
                            id={`service-name-${service.id}`}
                            type="text"
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="e.g., Haircut, Manicure, Facial"
                            value={service.name}
                            onChange={(e) => handleServiceChange(service.id, 'name', e.target.value)}
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor={`service-price-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                            Price (INR)*
                          </label>
                          <input
                            id={`service-price-${service.id}`}
                            type="text"
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="e.g., 500"
                            value={service.price}
                            onChange={(e) => handleServiceChange(service.id, 'price', e.target.value)}
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor={`service-duration-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                            Duration (minutes)*
                          </label>
                          <input
                            id={`service-duration-${service.id}`}
                            type="text"
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="e.g., 30"
                            value={service.duration}
                            onChange={(e) => handleServiceChange(service.id, 'duration', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      
                      {services.length > 1 && (
                        <button
                          type="button"
                          className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                          onClick={() => removeService(service.id)}
                          aria-label="Remove service"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500 hover:text-pink-500 hover:border-pink-300 transition-colors"
                    onClick={addService}
                  >
                    <Plus size={18} className="mr-2" />
                    Add Another Service
                  </button>
                </div>
                
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevStep}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextStep}
                  >
                    Next: Staff & Account
                  </Button>
                </div>
              </div>
            )}
            
            {/* Step 3: Staff and Account Details */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold mb-4">Staff & Account Details</h2>
                
                <div className="space-y-6 mb-6">
                  <div>
                    <h3 className="font-medium mb-3">Staff Members</h3>
                    <p className="text-gray-600 mb-4">Add information about your staff</p>
                    
                    <div className="space-y-4">
                      {staffMembers.map((staff, index) => (
                        <div key={staff.id} className="bg-gray-50 p-4 rounded-lg relative">
                          <h4 className="font-medium mb-2">Staff Member #{index + 1}</h4>
                          
                          <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                              <label htmlFor={`staff-name-${staff.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                                Staff Name*
                              </label>
                              <input
                                id={`staff-name-${staff.id}`}
                                type="text"
                                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                                placeholder="Enter staff name"
                                value={staff.name}
                                onChange={(e) => handleStaffChange(staff.id, e.target.value)}
                                required
                              />
                            </div>
                            
                            <div className="w-full md:w-40">
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Photo
                              </label>
                              <div className="flex flex-col items-center">
                                <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center overflow-hidden mb-2">
                                  {staff.photo ? (
                                    <img 
                                      src={staff.photo} 
                                      alt={staff.name} 
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <Camera size={20} className="text-gray-400" />
                                  )}
                                </div>
                                <label className="block w-full">
                                  <span className="sr-only">Choose staff photo</span>
                                  <input
                                    type="file"
                                    className="block w-full text-xs text-gray-500
                                      file:mr-2 file:py-1 file:px-2
                                      file:rounded-full file:border-0
                                      file:text-xs file:font-semibold
                                      file:bg-pink-50 file:text-pink-700
                                      hover:file:bg-pink-100"
                                    accept="image/*"
                                    onChange={(e) => handleStaffPhotoUpload(staff.id, e)}
                                  />
                                </label>
                              </div>
                            </div>
                          </div>
                          
                          {staffMembers.length > 1 && (
                            <button
                              type="button"
                              className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                              onClick={() => removeStaffMember(staff.id)}
                              aria-label="Remove staff member"
                            >
                              <Trash2 size={18} />
                            </button>
                          )}
                        </div>
                      ))}
                      
                      <button
                        type="button"
                        className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500 hover:text-pink-500 hover:border-pink-300 transition-colors"
                        onClick={addStaffMember}
                      >
                        <Plus size={18} className="mr-2" />
                        Add Another Staff Member
                      </button>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <h3 className="font-medium mb-4">Account Information</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address*
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail size={18} className="text-gray-400" />
                          </div>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="Enter business email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                          Password*
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Key size={18} className="text-gray-400" />
                          </div>
                          <input
                            id="password"
                            name="password"
                            type="password"
                            className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                          Confirm Password*
                        </label>
                        <input
                          id="confirmPassword"
                          name="confirmPassword"
                          type="password"
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          placeholder="Confirm your password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-pink-600 shadow-sm focus:border-pink-300 focus:ring focus:ring-pink-200 focus:ring-opacity-50"
                        required
                      />
                      <span className="ml-2 text-sm text-gray-600">
                        I agree to the{' '}
                        <a href="#" className="text-pink-600 hover:underline">
                          Terms of Service
                        </a>
                        {' '}and{' '}
                        <a href="#" className="text-pink-600 hover:underline">
                          Privacy Policy
                        </a>
                      </span>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevStep}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    isLoading={isLoading}
                  >
                    Create Business Account
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default BusinessSignup;