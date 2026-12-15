import { useEffect, useState } from "react";
import { api } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api("/products").then(data => setProducts(data.products)).catch(e => setError(e.message)); }, []);
  return <>
    <section className="hero"><p className="eyebrow">THE STARTER STORE</p><h1>Find your next favourite.</h1><p>A simple product catalogue powered by your Node.js API.</p></section>
    <div className="section-heading"><h2>Products</h2><span>{products.length} items</span></div>
    {error && <p className="error">{error}</p>}
    <div className="product-grid">
      {products.map(product => <article className="product-card" key={product._id}>
        <img src={product.image || "https://placehold.co/600x400?text=Product"} alt={product.name} />
        <div className="product-info"><span className="category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><strong>₹{Number(product.price).toLocaleString("en-IN")}</strong></div>
      </article>)}
    </div>
    {!products.length && !error && <p className="muted">No products found. Start the backend and run the seed command.</p>}
  </>;
}
