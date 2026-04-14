import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminReports({ setAdminTab }) {
  const [summary, setSummary] = useState(null);
  const [bestItem, setBestItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get("/api/reports/summary");
        setSummary(data);
        const items = await api.get("/api/reports/top-item");
        setBestItem(items);
      } catch (err) {
        setError(err.message || "Failed to load reports");
      }
    };
    load();
  }, []);

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>📈 Reports & Analytics</h2>
      {error && <div className="pill">❗ {error}</div>}

      <div className="adminStatsGrid">
        <div className="statCard"><div className="muted">Today Orders</div><div className="statBig">{summary?.today?.orders ?? 0}</div></div>
        <div className="statCard"><div className="muted">Today Revenue</div><div className="statBig">৳ {summary?.today?.revenue ?? 0}</div></div>
        <div className="statCard"><div className="muted">Month Orders</div><div className="statBig">{summary?.month?.orders ?? 0}</div></div>
        <div className="statCard"><div className="muted">Month Revenue</div><div className="statBig">৳ {summary?.month?.revenue ?? 0}</div></div>
      </div>

      <div className="card" style={{ padding: 16, marginTop: 16 }}>
        <h3 className="h3">Best Selling Item</h3>
        <p className="muted" style={{ marginBottom: 0 }}>
          {bestItem?.item_name ? `${bestItem.item_name} (${bestItem.total_quantity} sold)` : "No sales data yet."}
        </p>
      </div>
    </div>
  );
}
