import { useEffect, useState } from "react";
import { api } from "./api";

export default function AdminPanel({ equipment, onChange }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/equipment/me/admin")
      .then(() => setIsAdmin(true))
      .catch(() => setIsAdmin(false));
  }, []);

  if (!isAdmin) return null;

  async function add(e) {
    e.preventDefault();
    try {
      await api("/equipment", "POST", { name });
      setName("");
      setMessage("Equipment added");
      onChange();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function remove(item) {
    if (!window.confirm(`Remove ${item.name} and its bookings?`)) return;
    try {
      await api(`/equipment/${item._id}`, "DELETE");
      setMessage("Equipment removed");
      onChange();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="admin">
      <h2>Manage equipment (admin)</h2>
      <form onSubmit={add}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Equipment name" required />
        <button>Add</button>
      </form>
      {message && <p>{message}</p>}
      <ul>
        {equipment.map((item) => (
          <li key={item._id}>
            {item.name}
            <button onClick={() => remove(item)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}