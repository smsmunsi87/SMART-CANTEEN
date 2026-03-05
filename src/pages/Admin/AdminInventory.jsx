import React from "react";

export default function AdminInventory({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>📦 Inventory Management</h2>

      <p>Track ingredients and stock levels.</p>

      <div style={{marginTop:"20px"}}>

        <button>Add Inventory Item</button>

      </div>

      <table border="1" cellPadding="10" style={{marginTop:"20px"}}>

        <thead>
          <tr>
            <th>Ingredient</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Threshold</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>Chicken</td>
            <td>5</td>
            <td>kg</td>
            <td>3</td>
            <td>Low Stock</td>
          </tr>

          <tr>
            <td>Rice</td>
            <td>20</td>
            <td>kg</td>
            <td>5</td>
            <td>Available</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}