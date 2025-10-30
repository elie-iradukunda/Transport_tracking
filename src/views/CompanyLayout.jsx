import React from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { Users, Car, Map, BarChart, Briefcase } from "lucide-react";

const CompanyLayout = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Add Drivers", link: "/add-drivers", Icon: Users },
    { title: "Fleet Overview", link: "/fleet-overview", Icon: Car },
    { title: "Manage Routes", link: "/manage-routes", Icon: Map },
    { title: "Reports", link: "/reports", Icon: BarChart },
    { title: "Company Profile", link: "/company", Icon: Briefcase },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-6 md:p-12">
      {/* Top navigation */}
      <nav className="flex space-x-4 overflow-x-auto py-4 border-b border-gray-200 mb-6">
        {features.map((item, i) => (
          <button
            key={i}
            onClick={() => navigate(item.link)}
            className="flex items-center space-x-1 px-3 py-2 bg-white rounded-lg shadow-sm hover:bg-indigo-50 transition text-gray-800 font-medium"
          >
            <item.Icon size={18} />
            <span>{item.title}</span>
          </button>
        ))}
      </nav>

      {/* Page content */}
      <Outlet />
    </div>
  );
};

export default CompanyLayout;
