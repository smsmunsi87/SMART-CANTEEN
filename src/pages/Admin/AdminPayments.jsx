import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminPayments({ setAdminTab }) {
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  const loadPayments = async () => {
    try {
      const data = await api.get("/api/payments");
      setPayments(data);
    } catch (err) {
      setError(err.message || "Failed to load payments");
    }
  };

  useEffect(() => { loadPayments(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/payments/${id}/status`, { status });
      loadPayments();
    } catch (err) {
      setError(err.message || "Payment update failed");
    }
  };

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>💳 Payment Management</h2>
      {error && <div className="pill">❗ {error}</div>}

      <div className="tableWrap">
        <table className="adminTable">
          <thead>
            <tr>
              <th>Payment ID</th><th>Order ID</th><th>Method</th><th>Transaction ID</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((pay) => (
              <tr key={pay.id}>
                <td>{pay.id}</td>
                <td>{pay.order_id}</td>
                <td>{pay.method}</td>
                <td>{pay.transaction_id || "N/A"}</td>
                <td>{pay.status}</td>
                <td>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button className="btn btn--ghost" onClick={() => updateStatus(pay.id, "Approved")}>Approve</button>
                    <button className="btn btn--ghost" onClick={() => updateStatus(pay.id, "Rejected")}>Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
