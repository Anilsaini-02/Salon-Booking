import React, { useState } from 'react';
import { Plus, Pencil, Trash2, DollarSign, Clock, Check, X } from 'lucide-react';
import Button from '../../components/common/Button';
import { useNotification } from '../../contexts/NotificationContext';
import { Service } from '../../data/mockData';

const ManageServices: React.FC = () => {
  const { addNotification } = useNotification();
  
  // Initial services data (would come from API in a real app)
  const initialServices: Service[] = [
    {
      id: 's1',
      name: 'Haircut & Style',
      description: 'Professional haircut and styling tailored to your preferences and face shape.',
      price: 800,
      duration: 60
    },
    {
      id: 's2',
      name: 'Hair Coloring',
      description: 'Full hair coloring using premium products for vibrant, long-lasting results.',
      price: 2500,
      duration: 120
    },
    {
      id: 's3',
      name: 'Keratin Treatment',
      description: 'Smoothing treatment that eliminates frizz and adds shine to your hair.',
      price: 4000,
      duration: 180
    },
    {
      id: 's4',
      name: 'Hair Spa',
      description: 'Nourishing treatment to rejuvenate and repair damaged hair.',
      price: 1500,
      duration: 90
    }
  ];
  
  const [services, setServices] = useState<Service[]>(initialServices);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isAddingService, setIsAddingService] = useState(false);
  const [newService, setNewService] = useState<Omit<Service, 'id'>>({
    name: '',
    description: '',
    price: 0,
    duration: 30
  });
  
  // Handle editing a service
  const handleEditService = (service: Service) => {
    setEditingService(service);
  };
  
  // Handle saving edited service
  const handleSaveEdit = () => {
    if (!editingService) return;
    
    // Update service in the list
    const updatedServices = services.map(service => 
      service.id === editingService.id ? editingService : service
    );
    
    setServices(updatedServices);
    setEditingService(null);
    addNotification('success', 'Service updated successfully');
  };
  
  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingService(null);
  };
  
  // Handle delete service
  const handleDeleteService = (serviceId: string) => {
    // In a real app, this would be an API call
    const updatedServices = services.filter(service => service.id !== serviceId);
    setServices(updatedServices);
    addNotification('success', 'Service deleted successfully');
  };
  
  // Handle add new service
  const handleAddService = () => {
    setIsAddingService(true);
  };
  
  // Handle save new service
  const handleSaveNewService = () => {
    if (!newService.name || newService.price <= 0 || newService.duration <= 0) {
      addNotification('error', 'Please fill all fields correctly');
      return;
    }
    
    // Create new service with generated ID
    const service: Service = {
      id: `s${Date.now()}`,
      ...newService
    };
    
    setServices([...services, service]);
    setIsAddingService(false);
    setNewService({
      name: '',
      description: '',
      price: 0,
      duration: 30
    });
    
    addNotification('success', 'Service added successfully');
  };
  
  // Handle cancel add
  const handleCancelAdd = () => {
    setIsAddingService(false);
    setNewService({
      name: '',
      description: '',
      price: 0,
      duration: 30
    });
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Services</h1>
          <Button
            icon={<Plus size={18} />}
            onClick={handleAddService}
            disabled={isAddingService}
          >
            Add New Service
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Your Services</h2>
            <p className="text-gray-600 mt-1">
              Manage the services you offer to your customers
            </p>
          </div>
          
          {/* Service list */}
          <div className="divide-y divide-gray-200">
            {/* New service form */}
            {isAddingService && (
              <div className="p-6 bg-gray-50">
                <h3 className="font-medium text-lg mb-4">Add New Service</h3>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Service Name*
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                      value={newService.name}
                      onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      id="description"
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                      rows={3}
                      value={newService.description}
                      onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                    ></textarea>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                        Price (₹)*
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <DollarSign size={16} className="text-gray-400" />
                        </div>
                        <input
                          id="price"
                          type="number"
                          min="0"
                          step="50"
                          className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          value={newService.price}
                          onChange={(e) => setNewService({ ...newService, price: parseInt(e.target.value) || 0 })}
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                        Duration (minutes)*
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Clock size={16} className="text-gray-400" />
                        </div>
                        <input
                          id="duration"
                          type="number"
                          min="15"
                          step="15"
                          className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          value={newService.duration}
                          onChange={(e) => setNewService({ ...newService, duration: parseInt(e.target.value) || 30 })}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleCancelAdd}
                    icon={<X size={16} />}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveNewService}
                    icon={<Check size={16} />}
                  >
                    Save Service
                  </Button>
                </div>
              </div>
            )}
            
            {services.length > 0 ? (
              services.map(service => (
                <div key={service.id} className="p-6">
                  {editingService && editingService.id === service.id ? (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor={`edit-name-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                          Service Name*
                        </label>
                        <input
                          id={`edit-name-${service.id}`}
                          type="text"
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          value={editingService.name}
                          onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor={`edit-description-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          id={`edit-description-${service.id}`}
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          rows={3}
                          value={editingService.description}
                          onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                        ></textarea>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={`edit-price-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                            Price (₹)*
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <DollarSign size={16} className="text-gray-400" />
                            </div>
                            <input
                              id={`edit-price-${service.id}`}
                              type="number"
                              min="0"
                              step="50"
                              className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                              value={editingService.price}
                              onChange={(e) => setEditingService({ ...editingService, price: parseInt(e.target.value) || 0 })}
                              required
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor={`edit-duration-${service.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                            Duration (minutes)*
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Clock size={16} className="text-gray-400" />
                            </div>
                            <input
                              id={`edit-duration-${service.id}`}
                              type="number"
                              min="15"
                              step="15"
                              className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                              value={editingService.duration}
                              onChange={(e) => setEditingService({ ...editingService, duration: parseInt(e.target.value) || 30 })}
                              required
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex justify-end space-x-3">
                        <Button
                          variant="outline"
                          onClick={handleCancelEdit}
                          icon={<X size={16} />}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSaveEdit}
                          icon={<Check size={16} />}
                        >
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">{service.name}</h3>
                          <p className="text-gray-600 mt-1">{service.description}</p>
                        </div>
                        <div className="flex items-start">
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={<Pencil size={16} />}
                            onClick={() => handleEditService(service)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={<Trash2 size={16} />}
                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                            onClick={() => handleDeleteService(service.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center mt-4 text-sm">
                        <div className="flex items-center mr-6">
                          <DollarSign size={16} className="text-pink-500 mr-1" />
                          <span className="font-medium">₹{service.price}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock size={16} className="text-pink-500 mr-1" />
                          <span>{service.duration} minutes</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-gray-500 mb-2">You haven't added any services yet.</p>
                <p className="text-sm text-gray-400 mb-4">
                  Add services to let your customers know what you offer.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Plus size={16} />}
                  onClick={handleAddService}
                >
                  Add Your First Service
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageServices;