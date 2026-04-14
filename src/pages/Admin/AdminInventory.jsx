import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

const initialForm = { item_name: "", quantity: "", unit: "pcs", threshold: "" };

export default function AdminInventory({ setAdminTab }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      const data = await api.get("/api/inventory");
      setItems(data);
    } catch (err) {
      setError(err.message || "Failed to load inventory");
    }
  };

  useEffect(() => { loadItems(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        quantity: Number(form.quantity),
        threshold: Number(form.threshold),
      };
      if (editingId) {
        await api.put(`/api/inventory/${editingId}`, payload);
        setMessage("Inventory item updated.");
      } else {
        await api.post("/api/inventory", payload);
        setMessage("Inventory item added.");
      }
      setForm(initialForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(err.message || "Failed to save inventory item");
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      item_name: item.item_name,
      quantity: item.quantity,
      unit: item.unit,
      threshold: item.threshold,
    });
  };

  const removeItem = async (id) => {
    if (!window.confirm("Delete inventory item?")) return;
    try {
      await api.del(`/api/inventory/${id}`);
      setMessage("Inventory item deleted.");
      loadItems();
    } catch (err) {
      setError(err.message || "Delete failed");
    }
  };

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>📦 Inventory Management</h2>

      <form className="adminFormGrid" onSubmit={submit}>
        <input className="input" placeholder="Ingredient name" value={form.item_name} onChange={(e) => setForm({ ...form, item_name: e.target.value })} required />
        <input className="input" type="number" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
        <input className="input" placeholder="Unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} required />
        <input className="input" type="number" placeholder="Threshold" value={form.threshold} onChange={(e) => setForm({ ...form, threshold: e.target.value })} required />
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" type="submit">{editingId ? "Update" : "Add"}</button>
          {editingId && <button className="btn btn--ghost" type="button" onClick={() => { setEditingId(null); setForm(initialForm); }}>Cancel</button>}
        </div>
      </form>

      {message && <div className="pill">✅ {message}</div>}
      {error && <div className="pill">❗ {error}</div>}

      <div className="tableWrap">
        <table className="adminTable">
          <thead>
            <tr>
              <th>ID</th><th>Ingredient</th><th>Quantity</th><th>Threshold</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.item_name}</td>
                <td>{item.quantity} {item.unit}</td>
                <td>{item.threshold}</td>
                <td>{Number(item.quantity) <= Number(item.threshold) ? "Low Stock" : "Available"}</td>
                <td>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button className="btn btn--ghost" onClick={() => startEdit(item)}>Edit</button>
                    <button className="btn btn--ghost" onClick={() => removeItem(item.id)}>Delete</button>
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
