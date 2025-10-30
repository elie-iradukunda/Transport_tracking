import { useState, useEffect } from "react";

const AddDriverForm = () => {
  const [drivers, setDrivers] = useState([]);
  const [idNumber, setIdNumber] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [line, setLine] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [location, setLocation] = useState("");
  const [profilePic, setProfilePic] = useState(null);

  // Load drivers from localStorage
  useEffect(() => {
    const storedDrivers = JSON.parse(localStorage.getItem("drivers")) || [];
    setDrivers(storedDrivers);
  }, []);

  // Save drivers to localStorage
  useEffect(() => {
    localStorage.setItem("drivers", JSON.stringify(drivers));
  }, [drivers]);

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result); // store base64
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDriver = {
      id: Date.now(),
      idNumber,
      name,
      phone,
      email,
      line,
      vehicle,
      location,
      profilePic,
      status: "active",
    };
    setDrivers([...drivers, newDriver]);

    // Reset form
    setIdNumber("");
    setName("");
    setPhone("");
    setEmail("");
    setLine("");
    setVehicle("");
    setLocation("");
    setProfilePic(null);
    document.getElementById("profilePic").value = null;
  };

  // Filter by line
  const [filterLine, setFilterLine] = useState("");
  const filteredDrivers = filterLine
    ? drivers.filter((d) => d.line.toLowerCase() === filterLine.toLowerCase())
    : drivers;

  return (
    <div className="mt-4">
      <h2 className="text-2xl font-bold mb-4">Add New Driver</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-white p-6 rounded-xl shadow-lg">
        <input
          type="text"
          placeholder="ID Number"
          value={idNumber}
          onChange={(e) => setIdNumber(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          placeholder="Line / Route"
          value={line}
          onChange={(e) => setLine(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          placeholder="Vehicle"
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          placeholder="Location / Base"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
        <div>
          <label className="block mb-1 font-medium">Profile Picture</label>
          <input
            type="file"
            id="profilePic"
            accept="image/*"
            onChange={handleProfileUpload}
            className="border p-2 w-full rounded"
          />
        </div>
        <div className="md:col-span-2 flex justify-end items-end">
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
          >
            Add Driver
          </button>
        </div>
      </form>

      {/* Filter by Line */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by Line"
          value={filterLine}
          onChange={(e) => setFilterLine(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Display drivers */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-xl shadow-lg">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-2 py-1">ID Number</th>
              <th className="border px-2 py-1">Profile</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Phone</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Line</th>
              <th className="border px-2 py-1">Vehicle</th>
              <th className="border px-2 py-1">Location</th>
              <th className="border px-2 py-1">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredDrivers.map((driver) => (
              <tr key={driver.id} className="text-center">
                <td className="border px-2 py-1">{driver.idNumber}</td>
                <td className="border px-2 py-1">
                  {driver.profilePic ? (
                    <img
                      src={driver.profilePic}
                      alt="profile"
                      className="w-12 h-12 rounded-full mx-auto"
                    />
                  ) : (
                    "-"
                  )}
                </td>
                <td className="border px-2 py-1">{driver.name}</td>
                <td className="border px-2 py-1">{driver.phone}</td>
                <td className="border px-2 py-1">{driver.email}</td>
                <td className="border px-2 py-1">{driver.line}</td>
                <td className="border px-2 py-1">{driver.vehicle}</td>
                <td className="border px-2 py-1">{driver.location}</td>
                <td className="border px-2 py-1">{driver.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddDriverForm;
