import React from 'react';
import { Users, Settings, BarChart, LayoutDashboard, } from 'lucide-react';

// --- 1. COMPONENT: Card ---
// This component replaces the relative import "../components/Card"
const Card = ({ title, description, Icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
        <Icon size={24} />
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
    <button className="mt-4 text-sm font-medium text-indigo-500 hover:text-indigo-700 transition">
      Access Panel →
    </button>
  </div>
);

// --- 2. COMPONENT: AdminView (Based on your input) ---
const AdminView = () => {
  // Mapping the user's features to use the new Icon prop
  const features = [
    { title: "User Management", description: "Add, remove, and modify user roles and access permissions across the system.", Icon: Users },
    { title: "System Settings", description: "Configure global parameters, security policies, and application environment variables.", Icon: Settings },
    { title: "Reports & Analytics", description: "Analyze system-wide performance, audit logs, and critical operational metrics.", Icon: BarChart },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center space-x-4 pb-4 border-b border-gray-200">
          <LayoutDashboard size={32} className="text-indigo-600" />
          <h1 className="text-3xl font-extrabold text-gray-900">
            Platform Administration Dashboard
          </h1>
        </header>

        <h2 className="text-2xl font-bold text-gray-800 pt-4">Core Functions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>

        <section className="mt-10 p-6 bg-white rounded-xl shadow-inner border-t-4 border-indigo-400">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">System Overview</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Active Users:</strong> 1,245</p>
                <p><strong>Data Health:</strong> Excellent</p>
                <p><strong>Last Backup:</strong> 5 minutes ago</p>
                <p><strong>Pending Tasks:</strong> 3</p>
            </div>
        </section>
      </div>
    </div>
  );
};

export default AdminView;


