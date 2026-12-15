import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return <section className="profile-card">
    <div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
    <p className="eyebrow">YOUR ACCOUNT</p><h1>Profile</h1>
    <div className="profile-row"><span>Name</span><strong>{user?.name}</strong></div>
    <div className="profile-row"><span>Email</span><strong>{user?.email}</strong></div>
    <p className="muted small">Your profile information is loaded from the protected /api/auth/me endpoint.</p>
  </section>;
}
