import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminDashboard({ setAdminTab }) {
  const [summary, setSummary] = useState(null);
  const [db, setDb] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [summaryData, dbData] = await Promise.all([
          api.get("/api/reports/summary"),
          api.get("/api/db/quick"),
        ]);
        setSummary(summaryData);
        setDb(dbData);
      } catch (err) {
        setError(err.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>📊 Dashboard</h2>

      {loading ? <div className="empty">Loading dashboard...</div> : error ? <div className="pill">❗ {error}</div> : (
        <div className="adminStatsGrid">
          <div className="statCard"><div className="muted">Today Orders</div><div className="statBig">{summary?.today?.orders ?? 0}</div></div>
          <div className="statCard"><div className="muted">Today Revenue</div><div className="statBig">৳ {summary?.today?.revenue ?? 0}</div></div>
          <div className="statCard"><div className="muted">Month Orders</div><div className="statBig">{summary?.month?.orders ?? 0}</div></div>
          <div className="statCard"><div className="muted">Menu Items</div><div className="statBig">{db?.menu_items ?? 0}</div></div>
          <div className="statCard"><div className="muted">Inventory Items</div><div className="statBig">{db?.inventory_items ?? 0}</div></div>
          <div className="statCard"><div className="muted">Payments</div><div className="statBig">{db?.payments ?? 0}</div></div>
        </div>
      )}
    </div>
  );
}
