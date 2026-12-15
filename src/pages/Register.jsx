import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/profile" replace />;
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await register(form.name, form.email, form.password); navigate("/profile"); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-card"><p className="eyebrow">GET STARTED</p><h1>Create account</h1><p className="muted">Register to use the starter store.</p>
    <form onSubmit={submit}>
      <label>Name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
      <label>Email<input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
      <label>Password<input type="password" minLength="6" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary full" disabled={busy}>{busy ? "Creating..." : "Create account"}</button>
    </form><p className="muted center">Already registered? <Link to="/login">Login</Link></p>
  </section>;
}
