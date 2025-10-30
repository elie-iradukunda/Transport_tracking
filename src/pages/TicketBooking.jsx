import React, { useState } from "react";

const TicketBooking = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [paid, setPaid] = useState(false);

  const handlePay = () => {
    if (name && phone && destination) {
      setPaid(true);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Book Your Ticket</h2>
      <input
        type="text"
        placeholder="Your Full Name"
        className="border p-2 w-full rounded mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone Number"
        className="border p-2 w-full rounded mb-3"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        type="text"
        placeholder="Destination"
        className="border p-2 w-full rounded mb-3"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <button
        onClick={handlePay}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Pay Now
      </button>

      {paid && (
        <div className="mt-4 text-green-600">
          Payment successful ✅ — Ticket sent to your phone!
        </div>
      )}
    </div>
  );
};

export default TicketBooking;
