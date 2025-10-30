import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CompanyView from "./views/CompanyView";
import AdminView from "./views/AdminView";
import DriverView from "./views/DriverView";
import PassengerView from "./views/PassengerView";

import Notification from "./components/Notification";
import Navbar from "./components/Navbar";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import AddDriverForm from './views/companyComponents/AddDriverForm';
import FleetOverview from './views/companyComponents/FleetOverview';
import ManageRoutes from './views/companyComponents/ManageRoutes';
import Reports from './views/companyComponents/Reports';

import './index.css';
import TicketPage from "./views/companyComponents/TicketPage";

function App() {
  const [notification, setNotification] = useState(null);

  // Sample data for company pages
  const driversData = [
    { id: 1, name: "John Doe", status: "active" },
    { id: 2, name: "Jane Smith", status: "inactive" },
  ];

  const routesData = [
    { id: 1, name: "Route A", scheduled: true },
    { id: 2, name: "Route B", scheduled: false },
  ];

  const ticketsSold = 42;

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar setNotification={setNotification} />

        {notification && (
          <div className="p-4">
            <Notification message={notification.message} type={notification.type} />
          </div>
        )}

        <div className="p-8">
          <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard/:role" element={<Dashboard />} />
            <Route path="/admin" element={<AdminView />} />
            <Route path="/driver" element={<DriverView />} />
            <Route path="/passenger" element={<PassengerView />} />
            

            {/* Company pages as direct routes */}
            <Route path="/add-drivers" element={<AddDriverForm />} />
            <Route path="/ticketpage" element={<TicketPage />} />

            <Route path="/manage-routes" element={<ManageRoutes />} />
            <Route path="/fleet-overview" element={<FleetOverview drivers={driversData} routes={routesData} ticketsSold={ticketsSold} />} />
            <Route path="/reports" element={<Reports drivers={driversData} routes={routesData} ticketsSold={ticketsSold} />} />

            {/* Company Dashboard */}
            <Route path="/company" element={<CompanyView />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
