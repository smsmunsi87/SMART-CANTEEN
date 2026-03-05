import React from "react";

export default function AdminDatabase({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>🗄️ Database Monitor</h2>

      <p>View database statistics and backups.</p>

      <div style={{marginTop:"20px"}}>

        <h3>Database Summary</h3>

        <p>Total Orders Stored: 320</p>
        <p>Total Transactions: 290</p>
        <p>Last Backup: 2 days ago</p>

      </div>

      <div style={{marginTop:"30px"}}>

        <button>Backup Database</button>
        <button>Download Backup</button>
        <button>Send Backup to Gmail</button>

      </div>

      <div style={{marginTop:"30px"}}>

        <h3>Recent Transactions</h3>

        <ul>
          <li>Order #1025 - Paid</li>
          <li>Order #1026 - Pending</li>
          <li>Order #1027 - Completed</li>
        </ul>

      </div>

    </div>
  );
}