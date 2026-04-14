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

export default function AdminShell({ onAdminLogout, adminUser, onMenuRefresh }) {
  const [adminTab, setAdminTab] = useState("home");

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout && typeof onAdminLogout === "function") onAdminLogout();
  };

  const sharedProps = { setAdminTab, onMenuRefresh };

  const renderPage = () => {
    switch (adminTab) {
      case "dashboard":
        return <AdminDashboard {...sharedProps} />;
      case "orders":
        return <AdminOrders {...sharedProps} />;
      case "menu":
        return <AdminMenu {...sharedProps} />;
      case "inventory":
        return <AdminInventory {...sharedProps} />;
      case "payments":
        return <AdminPayments {...sharedProps} />;
      case "reports":
        return <AdminReports {...sharedProps} />;
      case "settings":
        return <AdminSettings {...sharedProps} adminUser={adminUser} />;
      case "database":
        return <AdminDatabase {...sharedProps} />;
      default:
        return <AdminHome setAdminTab={setAdminTab} adminUser={adminUser} />;
    }
  };

  return (
    <div className="page">
      <div className="adminHeader">
        <div>
          <h2 className="h2" style={{ margin: 0 }}>Admin Panel</h2>
          <p className="muted" style={{ margin: "6px 0 0" }}>
            Logged in as <b>{adminUser?.username || "admin"}</b>
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>🏠 Admin Home</button>
          <button className="btn btn--ghost" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </div>

      {renderPage()}
    </div>
  );
}
