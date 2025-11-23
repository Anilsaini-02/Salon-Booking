import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Camera, Check, X } from 'lucide-react';
import Button from '../../components/common/Button';
import { useNotification } from '../../contexts/NotificationContext';
import { StaffMember } from '../../data/mockData';

const ManageStaff: React.FC = () => {
  const { addNotification } = useNotification();
  
  // Initial staff data (would come from API in a real app)
  const initialStaff: StaffMember[] = [
    {
      id: 'staff1',
      name: 'Priya Sharma',
      photo: 'https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialties: ['Haircuts', 'Styling', 'Coloring']
    },
    {
      id: 'staff2',
      name: 'Raj Kumar',
      photo: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialties: ['Men\'s Haircuts', 'Beard Grooming']
    },
    {
      id: 'staff3',
      name: 'Neha Patel',
      photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialties: ['Hair Treatments', 'Keratin Therapy']
    }
  ];
  
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [isAddingStaff, setIsAddingStaff] = useState(false);
  const [newStaff, setNewStaff] = useState<Omit<StaffMember, 'id'>>({
    name: '',
    photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', // Default placeholder
    specialties: []
  });
  const [newSpecialty, setNewSpecialty] = useState('');
  const [editSpecialty, setEditSpecialty] = useState('');
  
  // Handle editing a staff member
  const handleEditStaff = (staffMember: StaffMember) => {
    setEditingStaff(staffMember);
  };
  
  // Handle saving edited staff
  const handleSaveEdit = () => {
    if (!editingStaff) return;
    
    // Update staff in the list
    const updatedStaff = staff.map(staffMember => 
      staffMember.id === editingStaff.id ? editingStaff : staffMember
    );
    
    setStaff(updatedStaff);
    setEditingStaff(null);
    setEditSpecialty('');
    addNotification('success', 'Staff member updated successfully');
  };
  
  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingStaff(null);
    setEditSpecialty('');
  };
  
  // Handle delete staff
  const handleDeleteStaff = (staffId: string) => {
    // In a real app, this would be an API call
    const updatedStaff = staff.filter(staffMember => staffMember.id !== staffId);
    setStaff(updatedStaff);
    addNotification('success', 'Staff member deleted successfully');
  };
  
  // Handle add new staff
  const handleAddStaff = () => {
    setIsAddingStaff(true);
  };
  
  // Handle save new staff
  const handleSaveNewStaff = () => {
    if (!newStaff.name) {
      addNotification('error', 'Please provide a name for the staff member');
      return;
    }
    
    // Create new staff with generated ID
    const staffMember: StaffMember = {
      id: `staff${Date.now()}`,
      ...newStaff
    };
    
    setStaff([...staff, staffMember]);
    setIsAddingStaff(false);
    setNewStaff({
      name: '',
      photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialties: []
    });
    setNewSpecialty('');
    
    addNotification('success', 'Staff member added successfully');
  };
  
  // Handle cancel add
  const handleCancelAdd = () => {
    setIsAddingStaff(false);
    setNewStaff({
      name: '',
      photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      specialties: []
    });
    setNewSpecialty('');
  };
  
  // Handle add specialty to new staff
  const handleAddSpecialty = () => {
    if (!newSpecialty.trim()) return;
    
    setNewStaff({
      ...newStaff,
      specialties: [...newStaff.specialties, newSpecialty.trim()]
    });
    setNewSpecialty('');
  };
  
  // Handle remove specialty from new staff
  const handleRemoveSpecialty = (specialty: string) => {
    setNewStaff({
      ...newStaff,
      specialties: newStaff.specialties.filter(s => s !== specialty)
    });
  };
  
  // Handle add specialty to editing staff
  const handleAddEditSpecialty = () => {
    if (!editSpecialty.trim() || !editingStaff) return;
    
    setEditingStaff({
      ...editingStaff,
      specialties: [...editingStaff.specialties, editSpecialty.trim()]
    });
    setEditSpecialty('');
  };
  
  // Handle remove specialty from editing staff
  const handleRemoveEditSpecialty = (specialty: string) => {
    if (!editingStaff) return;
    
    setEditingStaff({
      ...editingStaff,
      specialties: editingStaff.specialties.filter(s => s !== specialty)
    });
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Staff</h1>
          <Button
            icon={<Plus size={18} />}
            onClick={handleAddStaff}
            disabled={isAddingStaff}
          >
            Add New Staff
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Your Staff Members</h2>
            <p className="text-gray-600 mt-1">
              Manage the staff members at your business
            </p>
          </div>
          
          {/* Staff list */}
          <div className="divide-y divide-gray-200">
            {/* New staff form */}
            {isAddingStaff && (
              <div className="p-6 bg-gray-50">
                <h3 className="font-medium text-lg mb-4">Add New Staff Member</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <div className="flex flex-col items-center">
                      <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-200">
                        <img 
                          src={newStaff.photo}
                          alt="Staff"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <label className="block w-full text-center">
                        <div className="flex items-center justify-center text-sm text-pink-600 hover:text-pink-700 cursor-pointer">
                          <Camera size={16} className="mr-1" />
                          <span>Upload Photo</span>
                        </div>
                        <input 
                          type="file" 
                          className="hidden"
                          accept="image/*"
                          // In a real app, this would handle file upload
                        />
                      </label>
                      <p className="text-xs text-gray-500 mt-1">
                        Recommended: Square image, at least 300x300px
                      </p>
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Staff Name*
                        </label>
                        <input
                          id="name"
                          type="text"
                          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                          value={newStaff.name}
                          onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Specialties
                        </label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {newStaff.specialties.map((specialty, index) => (
                            <div 
                              key={index}
                              className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm flex items-center"
                            >
                              {specialty}
                              <button
                                type="button"
                                className="ml-1 text-pink-600 hover:text-pink-800"
                                onClick={() => handleRemoveSpecialty(specialty)}
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="flex">
                          <input
                            type="text"
                            className="block flex-1 rounded-l-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                            placeholder="Add specialty"
                            value={newSpecialty}
                            onChange={(e) => setNewSpecialty(e.target.value)}
                          />
                          <button
                            type="button"
                            className="px-3 py-2 bg-pink-500 text-white rounded-r-md hover:bg-pink-600"
                            onClick={handleAddSpecialty}
                          >
                            <Plus size={18} />
                          </button>
                        </div>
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
                    onClick={handleSaveNewStaff}
                    icon={<Check size={16} />}
                  >
                    Save Staff Member
                  </Button>
                </div>
              </div>
            )}
            
            {staff.length > 0 ? (
              staff.map(staffMember => (
                <div key={staffMember.id} className="p-6">
                  {editingStaff && editingStaff.id === staffMember.id ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-1">
                        <div className="flex flex-col items-center">
                          <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-200">
                            <img 
                              src={editingStaff.photo}
                              alt={editingStaff.name}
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
                        </div>
                      </div>
                      
                      <div className="md:col-span-2">
                        <div className="space-y-4">
                          <div>
                            <label htmlFor={`edit-name-${staffMember.id}`} className="block text-sm font-medium text-gray-700 mb-1">
                              Staff Name*
                            </label>
                            <input
                              id={`edit-name-${staffMember.id}`}
                              type="text"
                              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                              value={editingStaff.name}
                              onChange={(e) => setEditingStaff({ ...editingStaff, name: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Specialties
                            </label>
                            <div className="flex flex-wrap gap-2 mb-2">
                              {editingStaff.specialties.map((specialty, index) => (
                                <div 
                                  key={index}
                                  className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm flex items-center"
                                >
                                  {specialty}
                                  <button
                                    type="button"
                                    className="ml-1 text-pink-600 hover:text-pink-800"
                                    onClick={() => handleRemoveEditSpecialty(specialty)}
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                            </div>
                            <div className="flex">
                              <input
                                type="text"
                                className="block flex-1 rounded-l-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 border p-2"
                                placeholder="Add specialty"
                                value={editSpecialty}
                                onChange={(e) => setEditSpecialty(e.target.value)}
                              />
                              <button
                                type="button"
                                className="px-3 py-2 bg-pink-500 text-white rounded-r-md hover:bg-pink-600"
                                onClick={handleAddEditSpecialty}
                              >
                                <Plus size={18} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="md:col-span-3 flex justify-end space-x-3">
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
                    <div className="flex flex-col md:flex-row md:items-center">
                      <div className="md:w-24 mb-4 md:mb-0 mr-0 md:mr-6 flex justify-center">
                        <div className="w-20 h-20 rounded-full overflow-hidden">
                          <img 
                            src={staffMember.photo}
                            alt={staffMember.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900">{staffMember.name}</h3>
                        
                        <div className="mt-2">
                          <h4 className="text-sm font-medium text-gray-700">Specialties:</h4>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {staffMember.specialties.map((specialty, index) => (
                              <span 
                                key={index}
                                className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs"
                              >
                                {specialty}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex mt-4 md:mt-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Pencil size={16} />}
                          onClick={() => handleEditStaff(staffMember)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Trash2 size={16} />}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleDeleteStaff(staffMember.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <p className="text-gray-500 mb-2">You haven't added any staff members yet.</p>
                <p className="text-sm text-gray-400 mb-4">
                  Add staff members to allow customers to choose their preferred stylist.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Plus size={16} />}
                  onClick={handleAddStaff}
                >
                  Add Your First Staff Member
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageStaff;