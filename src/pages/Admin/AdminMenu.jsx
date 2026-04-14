import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

const initialForm = {
  name: "",
  price: "",
  category: "",
  image_url: "",
  available: true,
};

export default function AdminMenu({ setAdminTab, onMenuRefresh }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await api.get("/api/menu");
      setItems(data);
    } catch (err) {
      setError(err.message || "Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) {
        await api.put(`/api/menu/${editingId}`, payload);
        setMessage("Menu item updated successfully.");
      } else {
        await api.post("/api/menu", payload);
        setMessage("Menu item added successfully.");
      }
      resetForm();
      await loadItems();
      await onMenuRefresh?.();
    } catch (err) {
      setError(err.message || "Failed to save item");
    }
  };

  const onEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      price: item.price,
      category: item.category || "",
      image_url: item.image_url || "",
      available: item.available,
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this menu item?")) return;
    try {
      await api.del(`/api/menu/${id}`);
      setMessage("Menu item deleted.");
      await loadItems();
      await onMenuRefresh?.();
    } catch (err) {
      setError(err.message || "Delete failed");
    }
  };

  return (
    <div>
      <button className="btn btn--ghost" onClick={() => setAdminTab("home")}>⬅ Back</button>
      <h2 className="h2" style={{ marginTop: 16 }}>🍔 Menu Management</h2>

      <form className="adminFormGrid" onSubmit={handleSubmit}>
        <input className="input" placeholder="Item name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="input" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input className="input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input className="input" placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
        <label className="adminCheckbox"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available</label>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" type="submit">{editingId ? "Update Item" : "Add Item"}</button>
          {editingId && <button className="btn btn--ghost" type="button" onClick={resetForm}>Cancel</button>}
        </div>
      </form>

      {message && <div className="pill">✅ {message}</div>}
      {error && <div className="pill">❗ {error}</div>}

      {loading ? <div className="empty">Loading menu data...</div> : (
        <div className="tableWrap">
          <table className="adminTable">
            <thead>
              <tr>
                <th>ID</th><th>Item</th><th>Price</th><th>Category</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>৳ {item.price}</td>
                  <td>{item.category}</td>
                  <td>{item.available ? "Available" : "Unavailable"}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button className="btn btn--ghost" onClick={() => onEdit(item)}>Edit</button>
                      <button className="btn btn--ghost" onClick={() => onDelete(item.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
