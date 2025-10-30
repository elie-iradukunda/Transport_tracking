import React, { useState } from "react";

// Example lines and stops in Rwanda
const lines = [
  {
    name: "Kigali - Musanze",
    stops: [
      { destination: "Musanze", fare: 4000 },
      { destination: "Rurindo", fare: 3500 },
      { destination: "Kinigi", fare: 4200 },
    ],
  },
  {
    name: "Kigali - Rubavu",
    stops: [
      { destination: "Rubavu", fare: 5000 },
      { destination: "Gisenyi", fare: 5200 },
    ],
  },
  {
    name: "Kigali - Huye",
    stops: [
      { destination: "Huye", fare: 4500 },
      { destination: "Ngoma", fare: 4700 },
    ],
  },
];

const generateTicketID = () => `TKT-${Math.floor(Math.random() * 1000000)}`;

const TicketPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    line: lines[0].name,
    destination: lines[0].stops[0].destination,
    fare: lines[0].stops[0].fare,
  });

  const [ticketID, setTicketID] = useState(generateTicketID());
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [paid, setPaid] = useState(false);

  // Update form data
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...formData, [name]: value };

    // Update destinations and fare if line changes
    if (name === "line") {
      const selectedLine = lines.find((l) => l.name === value);
      updatedData.destination = selectedLine.stops[0].destination;
      updatedData.fare = selectedLine.stops[0].fare;
    }

    // Update fare if destination changes
    if (name === "destination") {
      const selectedLine = lines.find((l) => l.name === updatedData.line);
      const selectedStop = selectedLine.stops.find((s) => s.destination === value);
      updatedData.fare = selectedStop.fare;
    }

    setFormData(updatedData);
  };

  // Simulate MTN MoMo Payment
  const handlePayment = () => {
    if (!formData.name || !formData.phone) {
      alert("Please enter your Name and Phone number.");
      return;
    }

    // Simulate MoMo payment success
    setPaid(true);
    setTicketID(generateTicketID());
    setDate(new Date().toLocaleDateString());
    alert(`Payment of RWF ${formData.fare} successful! Ticket generated.`);
  };

  // Get available destinations for the selected line
  const availableDestinations = lines.find((l) => l.name === formData.line)?.stops || [];

  return (
    <div className="max-w-3xl mx-auto p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Ticket Booking</h1>

      {/* Booking Form */}
      <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded"
            placeholder="Your phone number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Select Line</label>
          <select
            name="line"
            value={formData.line}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded"
          >
            {lines.map((l, i) => (
              <option key={i} value={l.name}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Select Destination</label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded"
          >
            {availableDestinations.map((stop, i) => (
              <option key={i} value={stop.destination}>
                {stop.destination} - RWF {stop.fare}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-2">
          <p>
            <strong>Fare:</strong> RWF {formData.fare}
          </p>
        </div>

        <button
          onClick={handlePayment}
          className="mt-4 w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Pay with MTN MoMo
        </button>
      </div>

      {/* Ticket Display */}
      {paid && (
        <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Your Ticket</h2>
          <p><strong>Ticket ID:</strong> {ticketID}</p>
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
          <p><strong>Line:</strong> {formData.line}</p>
          <p><strong>Destination:</strong> {formData.destination}</p>
          <p><strong>Fare:</strong> RWF {formData.fare}</p>
          <p><strong>Bus Company:</strong> Example Transport Ltd</p>
          <p><strong>Seat:</strong> Auto assigned</p>
          <p><strong>Departure Time:</strong> Auto scheduled</p>
          <p className="mt-4 text-sm text-gray-500">
            Ticket is valid only for the selected date.
          </p>
        </div>
      )}
    </div>
  );
};

export default TicketPage;
