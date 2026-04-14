import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminDatabase({ setAdminTab }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get('/api/db/quick').then(setStats).catch((err) => setError(err.message || 'Failed to load database summary'));
  }, []);

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>🗄️ Database Monitor</h2>
      {error && <div className="pill">❗ {error}</div>}

      <div className="adminStatsGrid">
        <div className="statCard"><div className="muted">Orders Stored</div><div className="statBig">{stats?.orders ?? 0}</div></div>
        <div className="statCard"><div className="muted">Transactions</div><div className="statBig">{stats?.payments ?? 0}</div></div>
        <div className="statCard"><div className="muted">Menu Items</div><div className="statBig">{stats?.menu_items ?? 0}</div></div>
        <div className="statCard"><div className="muted">Inventory Items</div><div className="statBig">{stats?.inventory_items ?? 0}</div></div>
      </div>

      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <h3 className="h3">Database status</h3>
        <p className="muted">The backend is connected through PostgreSQL. Use pgAdmin or psql to inspect full tables.</p>
      </div>
    </div>
  );
}
