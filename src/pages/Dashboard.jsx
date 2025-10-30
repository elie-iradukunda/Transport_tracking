import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      window.location.href = "/login";
    } else {
      setUser(currentUser);
    }
  }, []);

  if (!user) return null;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h1>
      <p>Your role: {user.role}</p>

      {user.role === "company" && <p>Company dashboard here</p>}
      {user.role === "passenger" && <p>Passenger dashboard here</p>}
      {user.role === "admin" && <p>Admin dashboard (optional)</p>}
    </div>
  );
}
