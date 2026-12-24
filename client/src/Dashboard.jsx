import AdminPanel from "./AdminPanel";
import { useEffect, useState } from "react";
import { api } from "./api";
export default function Dashboard() {
  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ equipmentId: "", startTime: "", endTime: "" });
  const [message, setMessage] = useState("");

  async function load() {
    try {
      setEquipment(await api("/equipment"));
      setBookings(await api("/bookings/mine"));
    } catch (err) {
      setMessage(err.message);
    }
  }

  useEffect(() => { load(); }, []);
const [slots, setSlots] = useState([]);

useEffect(() => {
  setSlots([]);
  if (!form.equipmentId) return;

  api(`/bookings/slots/${form.equipmentId}`)
    .then(setSlots)
    .catch((err) => setMessage(err.message));
}, [form.equipmentId, bookings]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function book(e) {
    e.preventDefault();
    try {
      await api("/bookings", "POST", {
        equipmentId: form.equipmentId,
        startTime: new Date(form.startTime).toISOString(),
        endTime: new Date(form.endTime).toISOString()
      });
      setMessage("Booked successfully");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function cancel(id) {
    try {
      await api(`/bookings/${id}`, "DELETE");
      setMessage("Booking cancelled");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }
 const now = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 16);
  return (
    <div>
      <h2>Book equipment</h2>
      <form onSubmit={book}>
        <select name="equipmentId" value={form.equipmentId} onChange={change} required>
          <option value="">Select equipment</option>
          {equipment.map((item) => (
            <option key={item._id} value={item._id}>{item.name}</option>
          ))}
        </select>
        <label> From <input type="datetime-local" name="startTime" min={now} onChange={change} required /></label>
        <label> To <input type="datetime-local" name="endTime" min={form.startTime || now} onChange={change} required /></label>
        <button>Book</button>
      </form>
      <p>{message}</p>
      {slots.length > 0 && (
    <>
    <h3>Already booked</h3>
    <ul>
      {slots.map((s) => (
        <li key={s.startTime}>
          {new Date(s.startTime).toLocaleString()} to {new Date(s.endTime).toLocaleString()}
        </li>
      ))}
    </ul>
  </>
    )}
      <h2>My bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>
            {b.equipment?.name}: {new Date(b.startTime).toLocaleString()} to {new Date(b.endTime).toLocaleString()}
            <button onClick={() => cancel(b._id)}>Cancel</button>
          </li>
        ))}
      </ul>
      <AdminPanel equipment={equipment} onChange={load} />
    </div>
  );
}