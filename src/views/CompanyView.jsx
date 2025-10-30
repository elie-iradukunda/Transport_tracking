import React from "react";
import { Users, Car, Map, BarChart, Briefcase } from "lucide-react";
import { useNavigate, Outlet } from "react-router-dom";

// --- Card Component ---
const Card = ({ title, description, Icon, link }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
      <div className="flex items-center space-x-4 mb-4">
        <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
      <button
        onClick={() => navigate(link)}
        className="mt-4 text-sm font-medium text-indigo-500 hover:text-indigo-700 transition"
      >
        Access Panel →
      </button>
    </div>
  );
};

// --- CompanyView Component ---
const CompanyView = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Add Drivers", link: "/add-drivers", Icon: Users },
    { title: "Fleet Overview", link: "/fleet-overview", Icon: Car },
    { title: "Manage Routes", link: "/manage-routes", Icon: Map },
    { title: "Reports", link: "/reports", Icon: BarChart },
    { title: "Company Profile", link: "/company", Icon: Briefcase },
     { title: "DRRRRR", link: "/passenger", Icon: Briefcase },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Top Navigation */}
        <nav className="flex space-x-4 p-4 bg-white shadow sticky top-0 z-50 border-b border-gray-200">
          {features.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(item.link)}
              className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              <item.Icon size={20} />
              <span>{item.title}</span>
            </button>
          ))}
        </nav>

        {/* Dashboard Header */}
        <header className="flex items-center space-x-4 p-8 border-b border-gray-200">
          <Briefcase size={32} className="text-indigo-600" />
          <h1 className="text-3xl font-extrabold text-gray-900">
            Company Dashboard
          </h1>
        </header>

        

        {/* Main Content */}
        <div className="p-8 space-y-8">
          <h2 className="text-2xl font-bold text-gray-800">Company Panels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((item, i) => (
              <Card key={i} {...item} />
            ))}
          </div>

          <section className="p-6 bg-white rounded-xl shadow-inner border-t-4 border-indigo-400">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Company Overview
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <p><strong>Active Drivers:</strong> 56</p>
              <p><strong>Vehicles:</strong> 34</p>
              <p><strong>Ongoing Routes:</strong> 12</p>
              <p><strong>Pending Reports:</strong> 2</p>
            </div>
          </section>

          {/* Nested route content */}
          <div className="mt-8">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyView;
