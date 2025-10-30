import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CompanyView from "./views/CompanyView";
import AdminView from "./views/AdminView";
import DriverView from "./views/DriverView";
import PassengerView from "./views/PassengerView";
import Notification from "./components/Notification";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import './index.css';

function App() {
  const [notification, setNotification] = useState(null);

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
         
           
            <Route path="/company" element={<CompanyView />} />
            <Route path="/admin" element={<AdminView />} />
            <Route path="/driver" element={<DriverView />} />
            <Route path="/passenger" element={<PassengerView />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
