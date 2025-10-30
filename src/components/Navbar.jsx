import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ setNotification }) => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const role = e.target.value;
    if (!role) return;

    setNotification({ message: `${role} Dashboard loaded`, type: "info" });

    // Navigate to the corresponding route
    switch(role) {
      case "Company": navigate("/company"); break;
      case "Admin": navigate("/admin"); break;
      case "Driver": navigate("/driver"); break;
      case "Passenger": navigate("/passenger"); break;
      default: navigate("/select-role");
    }
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Transport Ticket System</h1>
      <select
        className="border border-gray-300 p-2 rounded-lg text-gray-700"
        onChange={handleChange}
        defaultValue=""
      >
        <option value="">Select Role</option>
        <option value="Company">Company</option>
        <option value="Admin">Admin</option>
        <option value="Driver">Driver</option>
        <option value="Passenger">Passenger</option>
      </select>
    </nav>
  );
};

export default Navbar;
