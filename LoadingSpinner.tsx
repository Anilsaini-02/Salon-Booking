import React from 'react';
import { Loader } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  fullScreen = false 
}) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };
  
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 dark:bg-gray-900/80 flex items-center justify-center z-50">
        <Loader className={`text-pink-500 animate-spin ${sizeClasses[size]}`} />
      </div>
    );
  }
  
  return (
    <div className="flex items-center justify-center py-4">
      <Loader className={`text-pink-500 animate-spin ${sizeClasses[size]}`} />
    </div>
  );
};

export default LoadingSpinner;