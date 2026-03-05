import React from "react";

export default function AdminHome({ setAdminTab }) {
  return (
    <div>
      <h1 className="adminPanelTitle">Admin Control Panel</h1>

      <div className="adminGrid">
        <div className="adminTile" onClick={() => setAdminTab("dashboard")} role="button" tabIndex={0}>
          <div className="adminIcon">📊</div>
          <div className="adminTileTitle">Dashboard</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("orders")} role="button" tabIndex={0}>
          <div className="adminIcon">🧾</div>
          <div className="adminTileTitle">Orders</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("menu")} role="button" tabIndex={0}>
          <div className="adminIcon">🍔</div>
          <div className="adminTileTitle">Menu</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("inventory")} role="button" tabIndex={0}>
          <div className="adminIcon">📦</div>
          <div className="adminTileTitle">Inventory</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("payments")} role="button" tabIndex={0}>
          <div className="adminIcon">💳</div>
          <div className="adminTileTitle">Payments</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("reports")} role="button" tabIndex={0}>
          <div className="adminIcon">📈</div>
          <div className="adminTileTitle">Reports</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("settings")} role="button" tabIndex={0}>
          <div className="adminIcon">⚙️</div>
          <div className="adminTileTitle">Settings</div>
        </div>

        <div className="adminTile" onClick={() => setAdminTab("database")} role="button" tabIndex={0}>
          <div className="adminIcon">🗄️</div>
          <div className="adminTileTitle">Database</div>
        </div>
      </div>
    </div>
  );
}