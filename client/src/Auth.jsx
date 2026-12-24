import { useState } from "react";
import { api } from "./api";

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      if (isLogin) {
        const data = await api("/auth/login", "POST", form);
        localStorage.setItem("token", data.token);
        onLogin();
      } else {
        await api("/auth/register", "POST", form);
        setIsLogin(true);
        setMessage("Registered. Please log in.");
      }
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      {!isLogin && <input name="name" placeholder="Name" onChange={change} required />}
      <input name="email" type="email" placeholder="Email" onChange={change} required />
      <input name="password" type="password" placeholder="Password" onChange={change} required minLength={6} />
      <button>{isLogin ? "Login" : "Register"}</button>
      {message && <p>{message}</p>}
      <button type="button" onClick={() => { setIsLogin(!isLogin); setMessage(""); }}>
        {isLogin ? "New here? Register" : "Have an account? Login"}
      </button>
    </form>
  );
}