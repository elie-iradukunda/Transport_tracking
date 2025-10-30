import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * Card Component for displaying features, links, or statistics.
 * It is designed to be highly reusable with customizable icons and colors.
 * * Props:
 * - title: The main title of the card.
 * - description: A brief explanation of the card's content or action.
 * - Icon: A Lucide-React icon component for visual representation.
 * - iconBgColor: Tailwind class for the icon's background (e.g., 'bg-blue-100').
 * - iconTextColor: Tailwind class for the icon and button color (e.g., 'text-blue-600').
 * - onClick: Optional click handler for the card/button action.
 */
const Card = ({ title, description, Icon, iconBgColor = 'bg-gray-100', iconTextColor = 'text-gray-600', onClick }) => {
  return (
    <div 
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 cursor-pointer h-full flex flex-col justify-between"
      onClick={onClick}
    >
      <div>
        <div className="flex items-center space-x-4 mb-4">
          <div className={`p-3 rounded-full ${iconBgColor} ${iconTextColor}`}>
            {Icon && <Icon size={24} />}
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
      
      <button 
        className={`mt-4 text-sm font-medium ${iconTextColor} hover:text-opacity-80 transition flex items-center`}
      >
        View Details 
        <ChevronRight size={16} className="ml-1" />
      </button>
    </div>
  );
};

export default Card;
