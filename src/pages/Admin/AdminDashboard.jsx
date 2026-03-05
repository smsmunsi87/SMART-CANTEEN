import React from "react";

export default function AdminDashboard({setAdminTab}){

  return(

    <div>

      <button onClick={()=>setAdminTab("home")}>⬅ Back</button>

      <h2>📊 Dashboard</h2>

      <p>Total Orders Today</p>
      <p>Total Revenue</p>
      <p>Pending Orders</p>

    </div>

  )
}