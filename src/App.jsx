import { Link, NavLink, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AddProduct from "./pages/AddProduct";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user, logout } = useAuth();
  return <div className="app">
    <header className="navbar">
      <Link className="brand" to="/">ShopStarter</Link>
      <nav>
        <NavLink to="/">Products</NavLink>
        {user ? <>
          <NavLink to="/products/new">Add product</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <button className="link-button" onClick={logout}>Logout</button>
        </> : <>
          <NavLink to="/login">Login</NavLink>
          <NavLink className="nav-cta" to="/register">Create account</NavLink>
        </>}
      </nav>
    </header>
    <main className="container">
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Protected><Profile /></Protected>} />
        <Route path="/products/new" element={<Protected><AddProduct /></Protected>} />
      </Routes>
    </main>
    <footer>React + Express starter project</footer>
  </div>;
}
