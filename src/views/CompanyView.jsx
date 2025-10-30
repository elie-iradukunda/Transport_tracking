
import { Users, Settings, BarChart, LayoutDashboard, Briefcase, Car, Map } from 'lucide-react';

// --- 1. COMPONENT: Card (Utility) ---
// This component displays feature details consistently across all dashboards.
const Card = ({ title, description, Icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
        <Icon size={50} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
    <button className="mt-4 text-sm font-medium text-indigo-500 hover:text-indigo-700 transition">
      Access Panel →
    </button>
  </div>
);

// --- 2. COMPONENT: AdminView (Original Page) ---
const AdminView = () => {
  const features = [
    { title: "User Management", description: "Add, remove, and modify user roles and access permissions across the system.", Icon: Users },
    { title: "System Settings", description: "Configure global parameters, security policies, and application environment variables.", Icon: Settings },
    { title: "Reports & Analytics", description: "Analyze system-wide performance, audit logs, and critical operational metrics.", Icon: BarChart },
  ];

  return (
    <div className="space-y-8">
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
  );
};

// --- 3. COMPONENT: CompanyView (New Page) ---
const CompanyView = () => {
  const features = [
    // Icons updated from emojis to LucideReact icons
    { title: "Add Drivers", description: "Register new drivers easily and manage their credentials and vehicle assignments.", Icon: Car },
    { title: "Manage Routes", description: "Define, assign, and monitor transport routes, schedules, and pricing.", Icon: Map },
    { title: "View Reports", description: "Track ticket sales, driver performance, and operational efficiency.", Icon: BarChart },
  ];

  return (
    <div className="space-y-8">
        <header className="flex items-center space-x-4 pb-4 border-b border-gray-200">
            <Briefcase size={32} className="text-blue-600" />
            <h1 className="text-3xl font-extrabold text-gray-900">
                Transport Company Dashboard
            </h1>
        </header>

        <h2 className="text-2xl font-bold text-gray-800 pt-4">Operational Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <Card key={i} {...item} />
          ))}
        </div>

        <section className="mt-10 p-6 bg-white rounded-xl shadow-inner border-t-4 border-blue-400">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Fleet Overview</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><strong>Total Active Drivers:</strong> 85</p>
                <p><strong>Scheduled Routes Today:</strong> 42</p>
                <p><strong>Tickets Sold (Today):</strong> 4,510</p>
                <p><strong>Fleet Utilization:</strong> 88%</p>
            </div>
        </section>
    </div>
  );
};

// --- 4. MAIN APP COMPONENT (Router & Layout) ---
export default CompanyView
