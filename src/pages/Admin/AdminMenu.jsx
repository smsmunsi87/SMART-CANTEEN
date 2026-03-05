import React from "react";

export default function AdminMenu({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>🍔 Menu Management</h2>

      <p>Here the admin can manage food items.</p>

      <div style={{marginTop:"20px"}}>

        <button>Add New Item</button>

      </div>

      <div style={{marginTop:"20px"}}>

        <table border="1" cellPadding="10">

          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Burger</td>
              <td>120</td>
              <td>Fast Food</td>
              <td>Available</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          </tbody>

        </table>

      </div>

    </div>
  );
}