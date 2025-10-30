import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Users, Truck, MapPin, Ticket } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Reports = ({
  drivers = [],
  routes = [],
  ticketsSold = [],
  vehicles = [],
}) => {
  const ticketsArray = Array.isArray(ticketsSold) ? ticketsSold : [];

  // Calculate total revenue
  const totalRevenue = ticketsArray.reduce((sum, ticket) => sum + (ticket.fare || 0), 0);

  // Most popular route
  const routeCount = {};
  ticketsArray.forEach(ticket => {
    routeCount[ticket.line] = (routeCount[ticket.line] || 0) + 1;
  });
  const popularRoute =
    Object.keys(routeCount).length > 0
      ? Object.entries(routeCount).sort((a, b) => b[1] - a[1])[0][0]
      : "N/A";

  // Chart data for tickets sold per route
  const chartData = {
    labels: Object.keys(routeCount),
    datasets: [
      {
        label: "Tickets Sold",
        data: Object.values(routeCount),
        backgroundColor: "#22c55e",
      },
    ],
  };

  return (
    <section className="mt-6 p-6 bg-white rounded-xl shadow-inner border-t-4 border-green-400">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
        <Ticket size={24} className="text-green-600" />
        <span>Company Reports</span>
      </h3>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-green-50 p-4 rounded-lg shadow-sm flex flex-col space-y-2">
          <p><Users className="inline mr-2 text-green-600" /> <strong>Total Drivers:</strong> {drivers.length}</p>
          <p><Truck className="inline mr-2 text-green-600" /> <strong>Total Vehicles:</strong> {vehicles.length}</p>
          <p><MapPin className="inline mr-2 text-green-600" /> <strong>Total Routes:</strong> {routes.length}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow-sm flex flex-col space-y-2">
          <p><Ticket className="inline mr-2 text-green-600" /> <strong>Tickets Sold Today:</strong> {ticketsArray.length}</p>
          <p><strong>Total Revenue:</strong> RWF {totalRevenue}</p>
          <p><strong>Most Popular Route:</strong> {popularRoute}</p>
        </div>
      </div>

      {/* Tickets Sold Chart */}
      {ticketsArray.length > 0 && (
        <div className="mb-6 bg-green-50 p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-2">Tickets Sold Per Route</h4>
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>
      )}

      {/* Recent Tickets Table */}
      {ticketsArray.length > 0 && (
        <div className="bg-green-50 p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-2">Recent Tickets</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-green-100">
                  <th className="border px-2 py-1">Ticket ID</th>
                  <th className="border px-2 py-1">Passenger</th>
                  <th className="border px-2 py-1">Line</th>
                  <th className="border px-2 py-1">Destination</th>
                  <th className="border px-2 py-1">Fare (RWF)</th>
                </tr>
              </thead>
              <tbody>
                {ticketsArray.map((ticket, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-green-50"}>
                    <td className="border px-2 py-1">{ticket.id}</td>
                    <td className="border px-2 py-1">{ticket.name}</td>
                    <td className="border px-2 py-1">{ticket.line}</td>
                    <td className="border px-2 py-1">{ticket.destination}</td>
                    <td className="border px-2 py-1">{ticket.fare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default Reports;
