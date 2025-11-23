import React from 'react';
import { Clock } from 'lucide-react';
import Button from '../../components/common/Button';
import { Service } from '../../data/mockData';

interface ServiceSelectionProps {
  services: Service[];
  selectedServiceId: string | null;
  onSelectService: (serviceId: string) => void;
}

const ServiceSelection: React.FC<ServiceSelectionProps> = ({
  services,
  selectedServiceId,
  onSelectService
}) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-semibold mb-4">Select a Service</h2>
      <p className="text-gray-600 mb-6">
        Choose the service you'd like to book from the options below.
      </p>
      
      <div className="space-y-4">
        {services.map(service => (
          <div 
            key={service.id}
            className={`border rounded-lg overflow-hidden transition-all ${
              selectedServiceId === service.id
                ? 'border-pink-500 bg-pink-50'
                : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50/30'
            }`}
          >
            <button
              className="w-full text-left p-4 flex justify-between items-start"
              onClick={() => onSelectService(service.id)}
            >
              <div>
                <h3 className="font-medium text-gray-900">{service.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                <div className="flex items-center text-sm text-gray-500 mt-2">
                  <Clock size={14} className="mr-1" />
                  <span>{service.duration} min</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">₹{service.price}</p>
              </div>
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-end">
        <Button
          disabled={!selectedServiceId}
          onClick={() => {
            if (selectedServiceId) {
              onSelectService(selectedServiceId);
            }
          }}
        >
          Next: Select Staff
        </Button>
      </div>
    </div>
  );
};

export default ServiceSelection;