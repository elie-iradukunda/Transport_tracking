import React from 'react';
import { Map, Ticket, DollarSign, Truck, Route } from 'lucide-react';

// --- 1. COMPONENT: Card ---
// This component replaces the relative import "../components/Card"
const Card = ({ title, description, Icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 bg-red-100 rounded-full text-red-600">
        {/* Render the icon component */}
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
    <button className="mt-4 text-sm font-medium text-red-500 hover:text-red-700 transition">
      Go to Section →
    </button>
  </div>
);

// --- 2. COMPONENT: DriverView (The Core Dashboard) ---
const DriverView = () => {
  // Mapping the features to use Lucide-React icons
  const features = [
    { title: "Today's Trips", description: "Check your assigned routes, schedules, and vehicle details for the day.", Icon: Route },
    { title: "Passenger Tickets", description: "Use the built-in scanner to quickly confirm digital and SMS tickets.", Icon: Ticket },
    { title: "Earnings", description: "View your real-time performance metrics and calculate your daily earnings.", Icon: DollarSign },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center space-x-4 pb-4 border-b border-gray-200">
          <Truck size={32} className="text-red-600" />
          <h1 className="text-3xl font-extrabold text-gray-900">
            Driver Operational Dashboard
          </h1>
        </header>

        <h2 className="text-2xl font-bold text-gray-800 pt-4">Daily Operations</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>

        <section className="mt-10 p-6 bg-white rounded-xl shadow-inner border-t-4 border-red-400">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Current Assignment</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Route Name:</strong> Coastal Shuttle</p>
                <p><strong>Bus ID:</strong> VCL-305</p>
                <p><strong>Next Departure:</strong> 14:00 (In 45 minutes)</p>
                <p><strong>Occupancy:</strong> 25/30 Seats Sold</p>
            </div>
        </section>
      </div>
    </div>
  );
};

export default DriverView