import React from "react";

const tickets = [
  { id: 1, from: "Kigali", to: "Musanze", date: "2025-10-31", status: "Confirmed" },
  { id: 2, from: "Kigali", to: "Huye", date: "2025-11-02", status: "Confirmed" },
];

const UserProfile = () => (
  <div className="p-6 max-w-2xl mx-auto">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">My Profile</h2>
    <div className="bg-white shadow p-5 rounded-xl mb-6">
      <p><strong>Name:</strong> Elie Iradukunda</p>
      <p><strong>Phone:</strong> +250 78 000 000</p>
    </div>

    <h3 className="text-xl font-semibold mb-3 text-gray-700">My Tickets</h3>
    {tickets.map((ticket) => (
      <div key={ticket.id} className="bg-white shadow p-4 rounded mb-3 flex justify-between">
        <div>
          <p>{ticket.from} → {ticket.to}</p>
          <p className="text-gray-600 text-sm">{ticket.date}</p>
        </div>
        <span className="text-green-600">{ticket.status}</span>
      </div>
    ))}
  </div>
);

export default UserProfile;
