import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/profile" replace />;
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await login(form.email, form.password); navigate("/profile"); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-card"><p className="eyebrow">WELCOME BACK</p><h1>Login</h1><p className="muted">Sign in to access your profile.</p>
    <form onSubmit={submit}>
      <label>Email<input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
      <label>Password<input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary full" disabled={busy}>{busy ? "Signing in..." : "Login"}</button>
    </form><p className="muted center">New here? <Link to="/register">Create an account</Link></p>
  </section>;
}
