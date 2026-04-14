import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminOrders({ setAdminTab }) {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      const data = await api.get("/api/orders");
      setOrders(data);
    } catch (err) {
      setError(err.message || "Failed to load orders");
    }
  };

  useEffect(() => { loadOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/orders/${id}/status`, { status });
      loadOrders();
      if (selected?.order?.id === id) {
        const details = await api.get(`/api/orders/${id}/details`);
        setSelected(details);
      }
    } catch (err) {
      setError(err.message || "Could not update status");
    }
  };

  const loadDetails = async (id) => {
    try {
      const data = await api.get(`/api/orders/${id}/details`);
      setSelected(data);
    } catch (err) {
      setError(err.message || "Could not load details");
    }
  };

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>🧾 Orders</h2>
      {error && <div className="pill">❗ {error}</div>}

      <div className="tableWrap">
        <table className="adminTable">
          <thead>
            <tr>
              <th>ID</th><th>Token</th><th>Customer</th><th>Total</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.token_number}</td>
                <td>{order.customer_name || "Guest"}</td>
                <td>৳ {order.total_price}</td>
                <td>{order.status}</td>
                <td>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button className="btn btn--ghost" onClick={() => loadDetails(order.id)}>View</button>
                    <button className="btn btn--ghost" onClick={() => updateStatus(order.id, "Preparing")}>Preparing</button>
                    <button className="btn btn--ghost" onClick={() => updateStatus(order.id, "Completed")}>Complete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="card" style={{ padding: 16, marginTop: 16 }}>
          <h3 className="h3">Order #{selected.order?.id} Details</h3>
          <p className="muted">Payment: {selected.payment?.method || "N/A"} | Status: {selected.payment?.status || "N/A"}</p>
          <ul>
            {selected.items.map((item) => (
              <li key={item.id}>{item.item_name} × {item.quantity} = ৳ {Number(item.price) * Number(item.quantity)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
