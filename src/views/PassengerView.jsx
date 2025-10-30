import React from 'react';
import { Ticket, Calendar, MessageSquare, UserCircle } from 'lucide-react';

// --- 1. COMPONENT: Card ---
// This component replaces the relative import "../components/Card"
const Card = ({ title, description, Icon}) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 bg-green-100 rounded-full text-green-600">
        {/* Render the icon component */}
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
    <button className="mt-4 text-sm font-medium text-green-500 hover:text-green-700 transition">
      Explore →
    </button>
  </div>
);

// --- 2. COMPONENT: PassengerView (The Core Dashboard) ---
const PassengerView = () => {
  // Mapping the features to use Lucide-React icons
  const features = [
    { title: "Buy Ticket", description: "Quickly search, compare, and purchase tickets for your next journey.", Icon: Ticket },
    { title: "My Trips", description: "View details, track status, and manage your upcoming and previous bookings.", Icon: Calendar },
    { title: "Support", description: "Get instant help, access FAQs, or chat with our dedicated support team.", Icon: MessageSquare },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center space-x-4 pb-4 border-b border-gray-200">
          <UserCircle size={32} className="text-green-600" />
          <h1 className="text-3xl font-extrabold text-gray-900">
            Welcome to the Passenger Portal
          </h1>
        </header>

        <h2 className="text-2xl font-bold text-gray-800 pt-4">Quick Access</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>

        <section className="mt-10 p-6 bg-white rounded-xl shadow-inner border-t-4 border-green-400">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Trip Status Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Next Departure:</strong> Capital Express (08:00 AM)</p>
                <p><strong>Ticket ID:</strong> TKT-983412</p>
                <p><strong>Route:</strong> Downtown → Airport</p>
                <p><strong>Seats Reserved:</strong> 2</p>
            </div>
        </section>
      </div>
    </div>
  );
};

export default PassengerView