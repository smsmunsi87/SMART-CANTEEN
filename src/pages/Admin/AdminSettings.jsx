import React from "react";

export default function AdminSettings({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>⚙️ System Settings</h2>

      <p>Manage admin preferences and security.</p>

      <div style={{marginTop:"20px"}}>

        <h4>Change Admin Password</h4>

        <input placeholder="New Password" />
        <button>Update Password</button>

      </div>

      <div style={{marginTop:"30px"}}>

        <h4>System Controls</h4>

        <button>Logout All Sessions</button>

      </div>

    </div>
  );
}