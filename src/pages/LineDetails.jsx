import React from "react";
import { useParams, Link } from "react-router-dom";

const LineDetails = () => {
  const { id } = useParams();

  const lines = [
    { id: 1, from: "Kigali", to: "Musanze", status: "Departing soon" },
    { id: 2, from: "Kigali", to: "Huye", status: "On route" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Company #{id} Lines</h2>
      {lines.map((line) => (
        <div key={line.id} className="bg-white shadow p-4 rounded-lg mb-3 flex justify-between">
          <div>
            <p className="font-semibold">{line.from} → {line.to}</p>
            <p className="text-gray-600">{line.status}</p>
          </div>
          <Link to={`/book/${line.id}`} className="text-blue-600 hover:underline">
            Book Now
          </Link>
        </div>
      ))}
    </div>
  );
};

export default LineDetails;
