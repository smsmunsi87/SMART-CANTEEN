import React, { useState } from "react";

import AdminHome from "./AdminHome.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import AdminOrders from "./AdminOrders.jsx";
import AdminMenu from "./AdminMenu.jsx";
import AdminInventory from "./AdminInventory.jsx";
import AdminPayments from "./AdminPayments.jsx";
import AdminReports from "./AdminReports.jsx";
import AdminSettings from "./AdminSettings.jsx";
import AdminDatabase from "./AdminDatabase.jsx";

export default function AdminShell({ onAdminLogout }) {
  const [adminTab, setAdminTab] = useState("home");

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      if (typeof onAdminLogout === "function") {
        onAdminLogout();
      }
    }
  };

  const renderPage = () => {
    switch (adminTab) {
      case "dashboard":
        return <AdminDashboard setAdminTab={setAdminTab} />;

      case "orders":
        return <AdminOrders setAdminTab={setAdminTab} />;

      case "menu":
        return <AdminMenu setAdminTab={setAdminTab} />;

      case "inventory":
        return <AdminInventory setAdminTab={setAdminTab} />;

      case "payments":
        return <AdminPayments setAdminTab={setAdminTab} />;

      case "reports":
        return <AdminReports setAdminTab={setAdminTab} />;

      case "settings":
        return <AdminSettings setAdminTab={setAdminTab} />;

      case "database":
        return <AdminDatabase setAdminTab={setAdminTab} />;

      default:
        return <AdminHome setAdminTab={setAdminTab} />;
    }
  };

  return (
    <div className="page">
      {/* Header bar */}
      <div
        style={{
          marginTop: 10,
          marginBottom: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2 className="h2" style={{ margin: 0 }}>
            Admin Panel
          </h2>
          <p className="muted" style={{ margin: "6px 0 0" }}>
            Manage dashboard, orders, menu, inventory, payments, reports & database.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>
            🏠 Admin Home
          </button>

          <button className="btn btn--ghost" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Page content */}
      {renderPage()}
    </div>
  );
}