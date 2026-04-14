import React, { useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminSettings({ setAdminTab, adminUser }) {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updatePassword = async () => {
    setMessage("");
    setError("");
    try {
      await api.put(`/api/admin/${adminUser?.id || 1}/password`, { password });
      setPassword("");
      setMessage("Admin password updated successfully.");
    } catch (err) {
      setError(err.message || "Password update failed");
    }
  };

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>⚙️ System Settings</h2>

      <div className="card" style={{ padding: 16, maxWidth: 560 }}>
        <h4 style={{ marginTop: 0 }}>Change Admin Password</h4>
        <input className="input" type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={updatePassword}>Update Password</button>
        </div>
        {message && <div className="pill" style={{ marginTop: 12 }}>✅ {message}</div>}
        {error && <div className="pill" style={{ marginTop: 12 }}>❗ {error}</div>}
      </div>
    </div>
  );
}
