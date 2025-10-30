import React from "react";
import { Link } from "react-router-dom";

const PaymentSuccess = () => (
  <div className="text-center p-10">
    <h1 className="text-3xl font-bold text-green-600 mb-3">Payment Successful!</h1>
    <p className="text-gray-600 mb-6">Your ticket has been confirmed and sent to your SMS.</p>
    <Link to="/profile" className="bg-blue-600 text-white px-5 py-2 rounded-lg">
      View Ticket
    </Link>
  </div>
);

export default PaymentSuccess;
