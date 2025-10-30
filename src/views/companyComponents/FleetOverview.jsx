import React from "react";

const FleetOverview = ({ drivers = [], routes = [], ticketsSold = [], vehicles = [] }) => {
  // Ensure ticketsSold is an array
  const ticketsArray = Array.isArray(ticketsSold) ? ticketsSold : [];

  // Calculate metrics
  const totalActiveDrivers = drivers.filter(d => d.status === "active").length;
  const scheduledRoutesToday = routes.filter(r => r.scheduled).length;
  const fleetUtilization = Math.round((totalActiveDrivers / (drivers.length || 1)) * 100);
  const totalTicketsSold = ticketsArray.length;
  const totalRevenue = ticketsArray.reduce((sum, t) => sum + (t.fare || 0), 0);
  const activeVehicles = vehicles.filter(v => v.status === "active").length;

  return (
    <section className="mt-10 p-6 bg-white rounded-xl shadow-inner border-t-4 border-blue-400">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Fleet Overview</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-gray-700">
        <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
          <p><strong>Total Active Drivers:</strong> {totalActiveDrivers}</p>
          <p><strong>Active Vehicles:</strong> {activeVehicles}</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
          <p><strong>Scheduled Routes Today:</strong> {scheduledRoutesToday}</p>
          <p><strong>Fleet Utilization:</strong> {fleetUtilization}%</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
          <p><strong>Tickets Sold Today:</strong> {totalTicketsSold}</p>
          <p><strong>Total Revenue:</strong> RWF {totalRevenue}</p>
        </div>
      </div>

      {/* Optional: List of active drivers */}
      {drivers.length > 0 && (
        <div className="mt-6 bg-blue-50 p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-2">Active Drivers</h4>
          <ul className="list-disc list-inside text-sm">
            {drivers.filter(d => d.status === "active").map((driver, i) => (
              <li key={i}>{driver.name} - {driver.vehicle || "No Vehicle Assigned"}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Optional: List of scheduled routes */}
      {routes.length > 0 && (
        <div className="mt-6 bg-blue-50 p-4 rounded-lg shadow-sm">
          <h4 className="font-semibold mb-2">Scheduled Routes Today</h4>
          <ul className="list-disc list-inside text-sm">
            {routes.filter(r => r.scheduled).map((route, i) => (
              <li key={i}>{route.name} - Departure: {route.departureTime}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default FleetOverview;
