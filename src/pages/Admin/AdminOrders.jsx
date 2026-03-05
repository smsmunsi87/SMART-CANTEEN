import React from "react";

export default function AdminOrders({setAdminTab}){

  return(

    <div>

      <button onClick={()=>setAdminTab("home")}>⬅ Back</button>

      <h2>🧾 Orders</h2>

      <p>Here admin can view all orders.</p>

    </div>

  )
}