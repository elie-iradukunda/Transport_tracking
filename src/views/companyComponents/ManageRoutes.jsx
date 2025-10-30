import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ManageRoutes = () => {
  // Sample demo data
  const demoDrivers = [
    { id: 1, name: "John Doe", profilePic: "https://randomuser.me/api/portraits/men/1.jpg" },
    { id: 2, name: "Jane Smith", profilePic: "https://randomuser.me/api/portraits/women/2.jpg" },
    { id: 3, name: "Bob Johnson", profilePic: "https://randomuser.me/api/portraits/men/3.jpg" },
    { id: 4, name: "Alice Brown", profilePic: "https://randomuser.me/api/portraits/women/4.jpg" },
  ];

  const demoRoutes = [
    { id: 101, routeName: "Route A", from: "City Center", to: "North Station", assignedDriver: "John Doe", vehicle: "Bus 12", scheduledDate: "2025-11-30", status: "active" },
    { id: 102, routeName: "Route B", from: "East Market", to: "West Park", assignedDriver: "Jane Smith", vehicle: "Bus 34", scheduledDate: "2025-11-30", status: "inactive" },
    { id: 103, routeName: "Route C", from: "South Mall", to: "North Station", assignedDriver: "Bob Johnson", vehicle: "Bus 21", scheduledDate: "2025-12-01", status: "active" },
    { id: 104, routeName: "Route D", from: "East Market", to: "Airport", assignedDriver: "Alice Brown", vehicle: "Bus 45", scheduledDate: "2025-12-01", status: "active" },
  ];

  const [routes, setRoutes] = useState(() => {
    return JSON.parse(localStorage.getItem("routes")) || demoRoutes;
  });

  const [routeName, setRouteName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [assignedDriver, setAssignedDriver] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [status, setStatus] = useState("active");

  useEffect(() => {
    localStorage.setItem("routes", JSON.stringify(routes));
  }, [routes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRoute = {
      id: Date.now(),
      routeName,
      from,
      to,
      assignedDriver,
      vehicle,
      scheduledDate,
      status,
    };
    setRoutes([...routes, newRoute]);

    // Reset form
    setRouteName(""); setFrom(""); setTo(""); setAssignedDriver(""); setVehicle(""); setScheduledDate(""); setStatus("active");
  };

  // Data for Bar chart (routes per status)
  const statusCounts = routes.reduce(
    (acc, r) => {
      r.status === "active" ? acc.active++ : acc.inactive++;
      return acc;
    },
    { active: 0, inactive: 0 }
  );

  const chartData = {
    labels: ["Active Routes", "Inactive Routes"],
    datasets: [
      {
        label: "Number of Routes",
        data: [statusCounts.active, statusCounts.inactive],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  };

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-bold mb-4">Manage Routes</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-white p-6 rounded-xl shadow-lg">
        <input type="text" placeholder="Route Name / Line" value={routeName} onChange={(e) => setRouteName(e.target.value)} className="border p-2 w-full rounded" required />
        <input type="text" placeholder="From" value={from} onChange={(e) => setFrom(e.target.value)} className="border p-2 w-full rounded" required />
        <input type="text" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} className="border p-2 w-full rounded" required />
        <select value={assignedDriver} onChange={(e) => setAssignedDriver(e.target.value)} className="border p-2 w-full rounded">
          <option value="">Select Driver</option>
          {demoDrivers.map((d) => (<option key={d.id} value={d.name}>{d.name}</option>))}
        </select>
        <input type="text" placeholder="Vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="border p-2 w-full rounded" />
        <input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} className="border p-2 w-full rounded" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="border p-2 w-full rounded">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <div className="md:col-span-2 flex justify-end items-end">
          <button type="submit" className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition">Add Route</button>
        </div>
      </form>

      {/* Chart */}
      <div className="mb-6 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Route Status Overview</h3>
        <Bar data={chartData} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-lg">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 text-center">
            <tr>
              <th className="border px-2 py-1">Route ID</th>
              <th className="border px-2 py-1">Route Name</th>
              <th className="border px-2 py-1">From</th>
              <th className="border px-2 py-1">To</th>
              <th className="border px-2 py-1">Driver</th>
              <th className="border px-2 py-1">Vehicle</th>
              <th className="border px-2 py-1">Scheduled Date</th>
              <th className="border px-2 py-1">Status</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => {
              const driver = demoDrivers.find((d) => d.name === route.assignedDriver);
              return (
                <tr key={route.id} className="text-center">
                  <td className="border px-2 py-1">{route.id}</td>
                  <td className="border px-2 py-1">{route.routeName}</td>
                  <td className="border px-2 py-1">{route.from}</td>
                  <td className="border px-2 py-1">{route.to}</td>
                  <td className="border px-2 py-1 flex items-center justify-center space-x-2">
                    {driver && <img src={driver.profilePic} alt="driver" className="w-8 h-8 rounded-full" />}
                    <span>{route.assignedDriver || "-"}</span>
                  </td>
                  <td className="border px-2 py-1">{route.vehicle || "-"}</td>
                  <td className="border px-2 py-1">{route.scheduledDate || "-"}</td>
                  <td className={`border px-2 py-1 font-semibold ${route.status === "active" ? "text-green-600" : "text-red-600"}`}>{route.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageRoutes;
