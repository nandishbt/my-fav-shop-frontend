import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "General", image: "" });
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault(); setError("");
    try {
      await api("/products", { method: "POST", body: JSON.stringify({ ...form, price: Number(form.price) }) });
      navigate("/");
    } catch (err) { setError(err.message); }
  }
  return <section className="auth-card wide"><p className="eyebrow">CATALOGUE</p><h1>Add product</h1>
    <form onSubmit={submit}>
      <label>Product name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
      <label>Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label>
      <label>Price (₹)<input type="number" min="0" step="0.01" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></label>
      <label>Category<input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} /></label>
      <label>Image URL<input type="url" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary full">Save product</button>
    </form>
  </section>;
}
