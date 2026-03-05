import React from "react";

export default function AdminReports({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>📈 Reports & Analytics</h2>

      <p>Generate reports based on order data.</p>

      <div style={{marginTop:"20px"}}>

        <button>Daily Report</button>
        <button>Weekly Report</button>
        <button>Monthly Report</button>
        <button>Yearly Report</button>

      </div>

      <div style={{marginTop:"30px"}}>

        <h3>Summary</h3>

        <p>Total Orders: 150</p>
        <p>Total Revenue: 45,000 BDT</p>
        <p>Best Selling Item: Burger</p>

      </div>

    </div>
  );
}