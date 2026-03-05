import React from "react";

export default function AdminPayments({ setAdminTab }) {

  return (
    <div>

      <button onClick={() => setAdminTab("home")}>⬅ Back</button>

      <h2>💳 Payment Management</h2>

      <p>Monitor and approve customer payments.</p>

      <table border="1" cellPadding="10" style={{marginTop:"20px"}}>

        <thead>
          <tr>
            <th>Order ID</th>
            <th>Method</th>
            <th>Transaction ID</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>#1021</td>
            <td>bKash</td>
            <td>TX44523</td>
            <td>Pending</td>
            <td>
              <button>Approve</button>
              <button>Reject</button>
            </td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}