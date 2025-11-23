import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Camera, Save } from 'lucide-react';
import Button from '../../components/common/Button';
import { useNotification } from '../../contexts/NotificationContext';

const BusinessProfile: React.FC = () => {
  const { addNotification } = useNotification();
  
  // Initial profile data (would come from API in a real app)
  const initialProfile = {
    businessName: 'Glam & Style Salon',
    businessType: 'salon',
    email: 'info@glamandstyle.com',
    phone: '+91 9876543210',
    address: 'Koramangala, Bangalore',
    description: 'Premier hair salon offering cutting-edge styles, coloring, and treatments for all hair types.',
    photo: 'https://images.pexels.com/photos/3992861/pexels-photo-3992861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    openingHours: {
      monday: { open: '10:00', close: '20:00' },
      tuesday: { open: '10:00', close: '20:00' },
      wednesday: { open: '10:00', close: '20:00' },
      thursday: { open: '10:00', close: '20:00' },
      friday: { open: '10:00', close: '20:00' },
      saturday: { open: '10:00', close: '20:00' },
      sunday: { open: '11:00', close: '18:00' }
    }
  };
  
  const [profile, setProfile] = useState(initialProfile);
  
  // Handle profile field change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };
  
  // Handle opening hours change
  const handleOpeningHoursChange = (day: string, field: 'open' | 'close', value: string) => {
    setProfile({
      ...profile,
      openingHours: {
        ...profile.openingHours,
        [day]: {
          ...profile.openingHours[day as keyof typeof profile.openingHours],
          [field]: value
        }
      }
    });
  };
  
  // Handle save profile
  const handleSaveProfile = () => {
    // In a real app, this would be an API call
    addNotification('success', 'Business profile updated successfully');
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Business Profile</h1>
          <Button
            icon={<Save size={18} />}
            onClick={handleSaveProfile}
          >
            Save Changes
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Business Information</h2>
            <p className="text-gray-600 mt-1">
              Update your business details as they appear to customers
            </p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="md:col-span-1">
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-lg overflow-hidden mb-4 border-2 border-gray-200">
                    <img 
                      src={profile.photo}
                      alt="Business"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <label className="block w-full text-center">
                    <div className="flex items-center justify-center text-sm text-pink-600 hover:text-pink-700 cursor-pointer">
                      <Camera size={16} className="mr-1" />
                      <span>Change Photo</span>
                    </div>
                    <input 
                      type="file" 
                      className="hidden"
                      accept="image/*"
                      // In a real app, this would handle file upload
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-1">
                    Recommended: High-resolution image, at least 800x600px
                  </p>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Name*
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                      value={profile.businessName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Type*
                    </label>
                    <select
                      id="businessType"
                      name="businessType"
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                      value={profile.businessType}
                      onChange={handleChange}
                      required
                    >
                      <option value="salon">Salon</option>
                      <option value="parlour">Beauty Parlour</option>
                      <option value="spa">Spa Center</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Phone*
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone size={16} className="text-gray-400" />
                      </div>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        value={profile.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Email*
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail size={16} className="text-gray-400" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        value={profile.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                      Business Address*
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin size={16} className="text-gray-400" />
                      </div>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        value={profile.address}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Business Description*
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                value={profile.description}
                onChange={handleChange}
                required
              ></textarea>
              <p className="mt-1 text-sm text-gray-500">
                Describe your business, services, and what makes you unique. This will be shown to customers.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                <Clock size={18} className="mr-2 text-pink-500" />
                Opening Hours
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(profile.openingHours).map(([day, hours]) => (
                  <div key={day} className="flex items-center">
                    <div className="w-24 text-sm font-medium capitalize text-gray-700">
                      {day}
                    </div>
                    <div className="flex items-center space-x-2 flex-1">
                      <input
                        type="time"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        value={hours.open}
                        onChange={(e) => handleOpeningHoursChange(day, 'open', e.target.value)}
                      />
                      <span className="text-gray-500">to</span>
                      <input
                        type="time"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                        value={hours.close}
                        onChange={(e) => handleOpeningHoursChange(day, 'close', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-gray-200 flex justify-end">
            <Button
              icon={<Save size={18} />}
              onClick={handleSaveProfile}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;