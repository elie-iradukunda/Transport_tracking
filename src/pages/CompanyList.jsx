import React from "react";
import { Link } from "react-router-dom";

const companies = [
  { id: 1, name: "Volcano Express", lines: 12 },
  { id: 2, name: "Ritco", lines: 8 },
  { id: 3, name: "Horizon Express", lines: 10 },
];

const CompanyList = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">Available Companies</h2>
    <div className="grid md:grid-cols-3 gap-5">
      {companies.map((company) => (
        <Link
          key={company.id}
          to={`/company/${company.id}`}
          className="bg-white shadow p-5 rounded-xl hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-blue-600">{company.name}</h3>
          <p className="text-gray-600">{company.lines} active lines</p>
        </Link>
      ))}
    </div>
  </div>
);

export default CompanyList;
