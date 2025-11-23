import React from 'react';
import Button from '../../components/common/Button';
import { Center, Service, StaffMember } from '../../data/mockData';

interface StaffSelectionProps {
  staff: StaffMember[];
  selectedStaffId: string | null;
  onSelectStaff: (staffId: string | null) => void;
  onBack: () => void;
  center: Center;
}

const StaffSelection: React.FC<StaffSelectionProps> = ({
  staff,
  selectedStaffId,
  onSelectStaff,
  onBack,
  center
}) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-semibold mb-4">Select a Staff Member</h2>
      <p className="text-gray-600 mb-6">
        Choose the staff member you'd like for your appointment, or select "Any Available Staff".
      </p>
      
      <div className="mb-6">
        <button
          className={`w-full border rounded-lg p-4 text-left mb-4 transition-all ${
            selectedStaffId === null
              ? 'border-pink-500 bg-pink-50'
              : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50/30'
          }`}
          onClick={() => onSelectStaff(null)}
        >
          <h3 className="font-medium text-gray-900">Any Available Staff</h3>
          <p className="text-gray-600 text-sm mt-1">
            We'll assign you to the first available staff member.
          </p>
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map(staffMember => (
            <button
              key={staffMember.id}
              className={`text-left block border rounded-lg overflow-hidden transition-all ${
                selectedStaffId === staffMember.id
                  ? 'border-pink-500'
                  : 'border-gray-200 hover:border-pink-300'
              }`}
              onClick={() => onSelectStaff(staffMember.id)}
            >
              <div className="flex">
                <div className="w-24 h-24">
                  <img 
                    src={staffMember.photo}
                    alt={staffMember.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-gray-900">{staffMember.name}</h3>
                  <div className="mt-1">
                    <p className="text-xs text-gray-600 font-medium">Specialties:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {staffMember.specialties.slice(0, 2).map((specialty, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded"
                        >
                          {specialty}
                        </span>
                      ))}
                      {staffMember.specialties.length > 2 && (
                        <span className="text-xs text-gray-500">
                          +{staffMember.specialties.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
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
          onClick={() => onSelectStaff(selectedStaffId)}
        >
          Next: Select Date & Time
        </Button>
      </div>
    </div>
  );
};

export default StaffSelection;