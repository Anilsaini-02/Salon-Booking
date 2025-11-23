import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import Button from '../../components/common/Button';
import { TimeSlot } from '../../data/mockData';

interface DateTimeSelectionProps {
  timeSlots: TimeSlot[];
  selectedDate: string | null;
  selectedTimeSlotId: string | null;
  onSelectDateTime: (date: string, timeSlotId: string) => void;
  onBack: () => void;
}

const DateTimeSelection: React.FC<DateTimeSelectionProps> = ({
  timeSlots,
  selectedDate,
  selectedTimeSlotId,
  onSelectDateTime,
  onBack
}) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDateObj, setSelectedDateObj] = useState<Date | null>(
    selectedDate ? new Date(selectedDate) : null
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(selectedTimeSlotId);
  
  // Generate array of dates for the month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };
  
  // Navigate to previous month
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  
  // Navigate to next month
  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  
  // Check if a date is selectable (not in the past)
  const isDateSelectable = (year: number, month: number, day: number) => {
    const date = new Date(year, month, day);
    const todayCopy = new Date(today);
    todayCopy.setHours(0, 0, 0, 0);
    return date >= todayCopy;
  };
  
  // Handle date selection
  const handleDateSelect = (year: number, month: number, day: number) => {
    if (isDateSelectable(year, month, day)) {
      const date = new Date(year, month, day);
      setSelectedDateObj(date);
      setSelectedTimeSlot(null); // Clear time slot when date changes
    }
  };
  
  // Handle time slot selection
  const handleTimeSlotSelect = (timeSlotId: string) => {
    setSelectedTimeSlot(timeSlotId);
  };
  
  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Handle final selection
  const handleConfirm = () => {
    if (selectedDateObj && selectedTimeSlot) {
      const formattedDate = selectedDateObj.toISOString().split('T')[0]; // YYYY-MM-DD
      onSelectDateTime(formattedDate, selectedTimeSlot);
    }
  };
  
  // Calendar rendering
  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDayOfMonth = getFirstDayOfMonth(currentYear, currentMonth);
    
    const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });
    
    // Create array for days of week
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Create blank days for start of month
    const blanks = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      blanks.push(
        <div key={`blank-${i}`} className="h-10"></div>
      );
    }
    
    // Create days of month
    const daysArray = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = 
        today.getDate() === day && 
        today.getMonth() === currentMonth && 
        today.getFullYear() === currentYear;
      
      const isSelected = 
        selectedDateObj?.getDate() === day && 
        selectedDateObj?.getMonth() === currentMonth && 
        selectedDateObj?.getFullYear() === currentYear;
      
      const isSelectable = isDateSelectable(currentYear, currentMonth, day);
      
      daysArray.push(
        <button
          key={`day-${day}`}
          className={`h-10 w-10 rounded-full flex items-center justify-center text-sm ${
            isToday && !isSelected ? 'border border-pink-500 text-pink-600' : ''
          } ${
            isSelected ? 'bg-pink-500 text-white' : ''
          } ${
            !isSelectable ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-pink-100'
          }`}
          onClick={() => handleDateSelect(currentYear, currentMonth, day)}
          disabled={!isSelectable}
        >
          {day}
        </button>
      );
    }
    
    // Combine blanks and days
    const totalSlots = [...blanks, ...daysArray];
    const rows = [];
    let cells = [];
    
    totalSlots.forEach((day, i) => {
      if (i % 7 !== 0) {
        cells.push(day);
      } else {
        rows.push(cells);
        cells = [];
        cells.push(day);
      }
      if (i === totalSlots.length - 1) {
        rows.push(cells);
      }
    });
    
    return (
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={goToPreviousMonth}
            className="p-1 hover:bg-gray-100 rounded-full"
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-lg font-medium">
            {monthName} {currentYear}
          </h3>
          <button
            onClick={goToNextMonth}
            className="p-1 hover:bg-gray-100 rounded-full"
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map(day => (
            <div key={day} className="text-center text-xs font-medium text-gray-500">
              {day}
            </div>
          ))}
        </div>
        
        <div>
          {rows.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="grid grid-cols-7 gap-1 mb-1">
              {row.map((cell, cellIndex) => (
                <div key={`cell-${cellIndex}`} className="flex justify-center">
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-semibold mb-4">Select Date & Time</h2>
      <p className="text-gray-600 mb-6">
        Choose a convenient date and time for your appointment.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Calendar */}
        <div>
          <h3 className="font-medium mb-3">Select Date</h3>
          {renderCalendar()}
        </div>
        
        {/* Time slots */}
        <div>
          <h3 className="font-medium mb-3">Select Time</h3>
          
          {selectedDateObj ? (
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Available time slots for {formatDate(selectedDateObj)}:
              </p>
              
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map(slot => (
                  <button
                    key={slot.id}
                    className={`p-3 border rounded-md flex items-center justify-center ${
                      !slot.available
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : selectedTimeSlot === slot.id
                          ? 'bg-pink-50 border-pink-500 text-pink-700'
                          : 'hover:bg-pink-50 hover:border-pink-300'
                    }`}
                    onClick={() => slot.available && handleTimeSlotSelect(slot.id)}
                    disabled={!slot.available}
                  >
                    <Clock size={16} className="mr-1" />
                    <span>{slot.startTime} - {slot.endTime}</span>
                  </button>
                ))}
              </div>
              
              {timeSlots.every(slot => !slot.available) && (
                <p className="text-center text-gray-500 mt-4">
                  No available time slots for this date. Please select another date.
                </p>
              )}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500">
                Please select a date first.
              </p>
            </div>
          )}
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
          disabled={!selectedDateObj || !selectedTimeSlot}
          onClick={handleConfirm}
        >
          Next: Confirm Booking
        </Button>
      </div>
    </div>
  );
};

export default DateTimeSelection;