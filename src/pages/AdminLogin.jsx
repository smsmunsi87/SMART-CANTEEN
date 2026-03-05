import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";

export default function AdminLogin({ page, setPage, cartCount, onAdminLogin, onAdminNav, isAdminAuthed }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const ok = onAdminLogin?.(username, password);
    if (!ok) setErr("Invalid username or password");
  };

  return (
    <main className="page">
      <Navbar page={page} setPage={setPage} cartCount={cartCount} onAdminNav={onAdminNav} isAdminAuthed={isAdminAuthed} />

      <section className="card" style={{ maxWidth: 520, margin: "24px auto", padding: 16 }}>
        <h2 className="h2" style={{ marginTop: 0 }}>Admin Login</h2>
        <p className="muted" style={{ marginTop: 6 }}>
          This area is protected. Please login to continue.
        </p>

        <form onSubmit={submit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
          <label style={{ display: "grid", gap: 6 }}>
            <span className="muted">Username</span>
            <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" />
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            <span className="muted">Password</span>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </label>

          {err && <div className="pill">❗ {err}</div>}

          <button className="btn btn--full" type="submit">Login</button>

          <div className="muted" style={{ fontSize: 13 }}>
            Demo credentials: <b>admin</b> / <b>admin123</b> (change in <code>App.jsx</code>)
          </div>
        </form>
      </section>
    </main>
  );
}