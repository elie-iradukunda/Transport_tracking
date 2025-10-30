import React, { useEffect, useState } from 'react';
import { Info, CheckCircle, XCircle, AlertTriangle, X } from 'lucide-react';

/**
 * Notification Component for displaying temporary, dismissible alerts.
 * * Props:
 * - message: The text content of the notification.
 * - type: The style of the notification ('info', 'success', 'error', 'warning').
 * - onDismiss: Optional function to call when the notification is dismissed.
 * - duration: Optional time in ms after which the notification should auto-hide (default 5000).
 */
const Notification = ({ message, type = 'info', onDismiss, duration = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  // Auto-hide logic
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onDismiss) {
          onDismiss();
        }
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (onDismiss) {
      onDismiss();
    }
  };

  if (!isVisible) return null;

  let Icon, colorClasses;

  switch (type) {
    case 'success':
      Icon = CheckCircle;
      colorClasses = 'bg-green-100 border-green-400 text-green-700';
      break;
    case 'error':
      Icon = XCircle;
      colorClasses = 'bg-red-100 border-red-400 text-red-700';
      break;
    case 'warning':
      Icon = AlertTriangle;
      colorClasses = 'bg-yellow-100 border-yellow-400 text-yellow-700';
      break;
    case 'info':
    default:
      Icon = Info;
      colorClasses = 'bg-blue-100 border-blue-400 text-blue-700';
  }

  return (
    <div 
      className={`p-4 rounded-lg border flex items-start justify-between shadow-md transition-all duration-300 ease-in-out ${colorClasses}`}
      role="alert"
    >
      <div className="flex items-start">
        <Icon size={20} className="flex-shrink-0 mt-0.5" />
        <p className="ml-3 text-sm font-medium">
          {message}
        </p>
      </div>
      
      <button 
        onClick={handleDismiss} 
        className={`ml-4 p-1 rounded-full hover:bg-opacity-75 transition`}
        aria-label="Dismiss"
      >
        <X size={16} className="text-current" />
      </button>
    </div>
  );
};

export default Notification;
