import React from "react";

export default function AdminHome({ setAdminTab, adminUser }) {
  const tiles = [
    ["dashboard", "📊", "Dashboard"],
    ["orders", "🧾", "Orders"],
    ["menu", "🍔", "Menu"],
    ["inventory", "📦", "Inventory"],
    ["payments", "💳", "Payments"],
    ["reports", "📈", "Reports"],
    ["settings", "⚙️", "Settings"],
    ["database", "🗄️", "Database"],
  ];

  return (
    <div>
      <h1 className="adminPanelTitle">Admin Control Panel</h1>
      <p className="muted" style={{ marginTop: -10, marginBottom: 18 }}>
        Welcome back, {adminUser?.username || "Admin"}. Choose a module to manage the smart canteen system.
      </p>

      <div className="adminGrid">
        {tiles.map(([key, icon, label]) => (
          <div key={key} className="adminTile" onClick={() => setAdminTab(key)} role="button" tabIndex={0}>
            <div className="adminIcon">{icon}</div>
            <div className="adminTileTitle">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
