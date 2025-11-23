import React from 'react';
import { Calendar, Clock, MapPin, User, DollarSign, CheckCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import { mockTimeSlots, Center } from '../../data/mockData';

interface BookingConfirmationProps {
  center: Center;
  booking: {
    serviceId: string | null;
    staffId: string | null;
    date: string | null;
    timeSlotId: string | null;
  };
  onConfirm: () => void;
  onBack: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  center,
  booking,
  onConfirm,
  onBack
}) => {
  // Get service details
  const service = center.services.find(s => s.id === booking.serviceId);
  
  // Get staff details
  const staff = booking.staffId 
    ? center.staff.find(s => s.id === booking.staffId)
    : null;
  
  // Get time slot details
  const timeSlot = booking.timeSlotId
    ? mockTimeSlots.find(t => t.id === booking.timeSlotId)
    : null;
  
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
  
  if (!service || !booking.date || !timeSlot) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">
          Something went wrong. Please try booking again.
        </p>
        <Button onClick={onBack}>
          Go Back
        </Button>
      </div>
    );
  }
  
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold mb-2">Confirm Your Booking</h2>
        <p className="text-gray-600">
          Please review your booking details before confirming.
        </p>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4 text-gray-900">{center.name}</h3>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 text-pink-500">
              <MapPin size={20} />
            </div>
            <div className="ml-2">
              <p className="text-gray-900">{center.location}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 text-pink-500">
              <Calendar size={20} />
            </div>
            <div className="ml-2">
              <p className="text-gray-900">{formatDate(booking.date)}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 text-pink-500">
              <Clock size={20} />
            </div>
            <div className="ml-2">
              <p className="text-gray-900">{timeSlot.startTime} - {timeSlot.endTime}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 text-pink-500">
              <CheckCircle size={20} />
            </div>
            <div className="ml-2">
              <p className="text-gray-900">{service.name}</p>
              <p className="text-sm text-gray-600">{service.duration} minutes</p>
            </div>
          </div>
          
          {staff && (
            <div className="flex items-start">
              <div className="flex-shrink-0 w-6 text-pink-500">
                <User size={20} />
              </div>
              <div className="ml-2">
                <p className="text-gray-900">{staff.name}</p>
              </div>
            </div>
          )}
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 text-pink-500">
              <DollarSign size={20} />
            </div>
            <div className="ml-2">
              <p className="text-gray-900 font-medium">₹{service.price}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-4 mb-6">
        <h3 className="font-medium">Payment Information</h3>
        <p className="text-gray-600 text-sm">
          Payment will be collected at the center after your service is completed.
          You can pay using cash or any major credit/debit cards.
        </p>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
          <p className="font-medium mb-1">Cancellation Policy</p>
          <p>
            You can reschedule or cancel your appointment up to 4 hours before your scheduled time without any charges.
          </p>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          onClick={onBack}
        >
          Back
        </Button>
        <Button
          onClick={onConfirm}
        >
          Confirm Booking
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;