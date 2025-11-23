import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

interface NotificationItemProps {
  notification: Notification;
  onClose: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ 
  notification, 
  onClose 
}) => {
  useEffect(() => {
    // Automatically close after 5 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [onClose]);
  
  const { type, message } = notification;
  
  const typeConfig = {
    info: {
      icon: <Info size={20} className="text-blue-500" />,
      bgColor: 'bg-blue-50 border-blue-200',
      textColor: 'text-blue-700'
    },
    success: {
      icon: <CheckCircle size={20} className="text-green-500" />,
      bgColor: 'bg-green-50 border-green-200',
      textColor: 'text-green-700'
    },
    warning: {
      icon: <AlertTriangle size={20} className="text-yellow-500" />,
      bgColor: 'bg-yellow-50 border-yellow-200',
      textColor: 'text-yellow-700'
    },
    error: {
      icon: <AlertCircle size={20} className="text-red-500" />,
      bgColor: 'bg-red-50 border-red-200',
      textColor: 'text-red-700'
    }
  };
  
  const config = typeConfig[type];
  
  return (
    <div 
      className={`${config.bgColor} border rounded-lg shadow-lg p-4 flex items-start animate-slide-in`}
      style={{
        animationDuration: '0.3s'
      }}
    >
      <div className="flex-shrink-0 mr-3">
        {config.icon}
      </div>
      <div className={`flex-grow ${config.textColor}`}>
        <p className="text-sm font-medium">{message}</p>
      </div>
      <button 
        onClick={onClose} 
        className="ml-4 text-gray-400 hover:text-gray-600"
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default NotificationItem;