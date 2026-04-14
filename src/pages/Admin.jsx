import React from "react";
import Navbar from "../components/Navbar.jsx";

export default function Admin({ page, setPage, cartCount, onAdminLogout, onAdminNav, isAdminAuthed }) {
  return (
    <main className="page">
      <Navbar page={page} setPage={setPage} cartCount={cartCount} onAdminNav={onAdminNav} isAdminAuthed={isAdminAuthed} />

      <section className="card" style={{ maxWidth: 900, margin: "24px auto", padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <h2 className="h2" style={{ marginTop: 0 }}>Admin Portal</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              Add your admin features here (orders, menu management, users, reports, etc.)
            </p>
          </div>

          <button className="btn btn--ghost" onClick={onAdminLogout}>Logout</button>
        </div>

        <div style={{ marginTop: 18, display: "grid", gap: 12 }}>
          <div className="pill">✅ Protected route working</div>
          <div className="pill">📦 Next: view orders, approve payments, add/edit menu items</div>
        </div>
      </section>
    </main>
  );
}