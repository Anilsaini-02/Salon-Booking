import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors, Sparkles, Space as Spa } from 'lucide-react';

const CenterTypeSelection: React.FC = () => {
  const navigate = useNavigate();
  
  const handleCenterTypeSelection = (type: string) => {
    // Navigate to search with center type as a parameter
    navigate(`/search?type=${type}`);
  };
  
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Choose Type of Center
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Select the type of beauty center you're looking for
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Salon */}
          <button
            onClick={() => handleCenterTypeSelection('salon')}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
          >
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4">
              <Scissors className="text-pink-600" size={28} />
            </div>
            <h2 className="text-xl font-semibold mb-2">Salon</h2>
            <p className="text-gray-600">
              Hair cutting, styling, coloring, and treatments for all hair types.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              <p>Popular services:</p>
              <ul className="mt-1 space-y-1">
                <li>• Haircut & Styling</li>
                <li>• Hair Coloring</li>
                <li>• Hair Treatments</li>
              </ul>
            </div>
          </button>
          
          {/* Beauty Parlour */}
          <button
            onClick={() => handleCenterTypeSelection('parlour')}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="text-purple-600" size={28} />
            </div>
            <h2 className="text-xl font-semibold mb-2">Beauty Parlour</h2>
            <p className="text-gray-600">
              Facial treatments, makeup services, threading, waxing, and more.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              <p>Popular services:</p>
              <ul className="mt-1 space-y-1">
                <li>• Facials & Cleanup</li>
                <li>• Makeup Services</li>
                <li>• Threading & Waxing</li>
              </ul>
            </div>
          </button>
          
          {/* Spa */}
          <button
            onClick={() => handleCenterTypeSelection('spa')}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
          >
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
              <Spa className="text-teal-600" size={28} />
            </div>
            <h2 className="text-xl font-semibold mb-2">Spa Center</h2>
            <p className="text-gray-600">
              Relaxing massages, body treatments, and wellness therapies.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              <p>Popular services:</p>
              <ul className="mt-1 space-y-1">
                <li>• Full Body Massage</li>
                <li>• Body Scrub & Wrap</li>
                <li>• Reflexology</li>
              </ul>
            </div>
          </button>
        </div>
        
        <div className="mt-10 text-center">
          <button 
            onClick={() => navigate('/search')}
            className="text-pink-600 font-medium hover:underline"
          >
            View all beauty centers
          </button>
        </div>
      </div>
    </div>
  );
};

export default CenterTypeSelection;