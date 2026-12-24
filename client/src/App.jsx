import { useState } from "react";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  function logout() {
    localStorage.removeItem("token");
    setLoggedIn(false);
  }

  if (!loggedIn) return <Auth onLogin={() => setLoggedIn(true)} />;

  return (
    <div>
      <h1>Lab Equipment Booking</h1>
      <button onClick={logout}>Logout</button>
      <Dashboard />
    </div>
  );
}