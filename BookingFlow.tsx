import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { mockCenters, mockTimeSlots, Service, StaffMember } from '../../data/mockData';
import { useNotification } from '../../contexts/NotificationContext';
import ServiceSelection from './ServiceSelection';
import StaffSelection from './StaffSelection';
import DateTimeSelection from './DateTimeSelection';
import BookingConfirmation from './BookingConfirmation';

type BookingStep = 'service' | 'staff' | 'datetime' | 'confirmation';

interface BookingState {
  serviceId: string | null;
  staffId: string | null;
  date: string | null;
  timeSlotId: string | null;
}

const BookingFlow: React.FC = () => {
  const { centerId } = useParams<{ centerId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { addNotification } = useNotification();
  
  const [center, setCenter] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<BookingStep>('service');
  
  const [bookingState, setBookingState] = useState<BookingState>({
    serviceId: (location.state as any)?.selectedServiceId || null,
    staffId: (location.state as any)?.selectedStaffId || null,
    date: null,
    timeSlotId: null
  });
  
  // Get center data
  useEffect(() => {
    if (centerId) {
      // Simulate API call
      setTimeout(() => {
        const foundCenter = mockCenters.find(c => c.id === centerId);
        setCenter(foundCenter || null);
        setLoading(false);
        
        // If we have a pre-selected service or staff from state, move to next step
        if ((location.state as any)?.selectedServiceId) {
          setCurrentStep('staff');
        } else if ((location.state as any)?.selectedStaffId) {
          setCurrentStep('service');
        }
      }, 500);
    }
  }, [centerId, location.state]);
  
  // Handle service selection
  const handleServiceSelect = (serviceId: string) => {
    setBookingState(prev => ({ ...prev, serviceId }));
    setCurrentStep('staff');
  };
  
  // Handle staff selection
  const handleStaffSelect = (staffId: string | null) => {
    setBookingState(prev => ({ ...prev, staffId }));
    setCurrentStep('datetime');
  };
  
  // Handle date/time selection
  const handleDateTimeSelect = (date: string, timeSlotId: string) => {
    setBookingState(prev => ({ ...prev, date, timeSlotId }));
    setCurrentStep('confirmation');
  };
  
  // Handle booking confirmation
  const handleConfirmBooking = () => {
    // In a real app, this would be an API call to create the booking
    addNotification('success', 'Booking confirmed successfully!');
    navigate('/customer/dashboard');
  };
  
  // Handle navigation between steps
  const goToStep = (step: BookingStep) => {
    setCurrentStep(step);
  };
  
  // Loading state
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
  
  // Error state
  if (!center) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Center Not Found</h1>
            <p className="text-gray-600 mb-6">
              We couldn't find the beauty center you're looking for.
            </p>
            <button 
              className="px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600"
              onClick={() => navigate('/search')}
            >
              Back to Search
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Book an Appointment</h1>
            <p className="text-gray-600">at {center.name}</p>
          </div>
          
          {/* Booking progress */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className={`h-2 rounded-l-full ${
                  currentStep === 'service' ? 'bg-pink-500' : 
                  currentStep === 'staff' || currentStep === 'datetime' || currentStep === 'confirmation' ? 'bg-pink-500' : 
                  'bg-gray-200'
                }`}></div>
              </div>
              <div className="flex-shrink-0 mx-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'service' ? 'bg-pink-500 text-white' : 
                  currentStep === 'staff' || currentStep === 'datetime' || currentStep === 'confirmation' ? 'bg-pink-500 text-white' : 
                  'bg-gray-200 text-gray-500'
                }`}>
                  1
                </div>
              </div>
              <div className="flex-1">
                <div className={`h-2 ${
                  currentStep === 'staff' ? 'bg-pink-500' : 
                  currentStep === 'datetime' || currentStep === 'confirmation' ? 'bg-pink-500' : 
                  'bg-gray-200'
                }`}></div>
              </div>
              <div className="flex-shrink-0 mx-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'staff' ? 'bg-pink-500 text-white' : 
                  currentStep === 'datetime' || currentStep === 'confirmation' ? 'bg-pink-500 text-white' : 
                  'bg-gray-200 text-gray-500'
                }`}>
                  2
                </div>
              </div>
              <div className="flex-1">
                <div className={`h-2 ${
                  currentStep === 'datetime' ? 'bg-pink-500' : 
                  currentStep === 'confirmation' ? 'bg-pink-500' : 
                  'bg-gray-200'
                }`}></div>
              </div>
              <div className="flex-shrink-0 mx-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'datetime' ? 'bg-pink-500 text-white' : 
                  currentStep === 'confirmation' ? 'bg-pink-500 text-white' : 
                  'bg-gray-200 text-gray-500'
                }`}>
                  3
                </div>
              </div>
              <div className="flex-1">
                <div className={`h-2 rounded-r-full ${
                  currentStep === 'confirmation' ? 'bg-pink-500' : 'bg-gray-200'
                }`}></div>
              </div>
              <div className="flex-shrink-0 mx-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep === 'confirmation' ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  4
                </div>
              </div>
            </div>
            
            <div className="flex justify-between mt-2 text-sm">
              <div className={`${
                currentStep === 'service' ? 'text-pink-600 font-medium' : 'text-gray-500'
              }`}>
                Select Service
              </div>
              <div className={`${
                currentStep === 'staff' ? 'text-pink-600 font-medium' : 'text-gray-500'
              }`}>
                Select Staff
              </div>
              <div className={`${
                currentStep === 'datetime' ? 'text-pink-600 font-medium' : 'text-gray-500'
              }`}>
                Date & Time
              </div>
              <div className={`${
                currentStep === 'confirmation' ? 'text-pink-600 font-medium' : 'text-gray-500'
              }`}>
                Confirm
              </div>
            </div>
          </div>
          
          {/* Booking steps */}
          <div className="p-6">
            {/* Step 1: Service Selection */}
            {currentStep === 'service' && (
              <ServiceSelection 
                services={center.services}
                selectedServiceId={bookingState.serviceId}
                onSelectService={handleServiceSelect}
              />
            )}
            
            {/* Step 2: Staff Selection */}
            {currentStep === 'staff' && (
              <StaffSelection 
                staff={center.staff}
                selectedStaffId={bookingState.staffId}
                onSelectStaff={handleStaffSelect}
                onBack={() => goToStep('service')}
                center={center}
              />
            )}
            
            {/* Step 3: Date & Time Selection */}
            {currentStep === 'datetime' && (
              <DateTimeSelection 
                timeSlots={mockTimeSlots}
                selectedDate={bookingState.date}
                selectedTimeSlotId={bookingState.timeSlotId}
                onSelectDateTime={handleDateTimeSelect}
                onBack={() => goToStep('staff')}
              />
            )}
            
            {/* Step 4: Confirmation */}
            {currentStep === 'confirmation' && (
              <BookingConfirmation 
                center={center}
                booking={bookingState}
                onConfirm={handleConfirmBooking}
                onBack={() => goToStep('datetime')}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;