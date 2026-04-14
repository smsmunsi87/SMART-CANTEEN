import React, { useEffect, useMemo, useState } from "react";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Cart from "./pages/Cart.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminShell from "./pages/Admin/AdminShell.jsx";
import menuFallbackData from "./data/menuData.jsx";
import { api } from "./lib/api.js";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [items, setItems] = useState([]);
  const [itemsLoading, setItemsLoading] = useState(true);
  const [itemsError, setItemsError] = useState("");
  const [isAdminAuthed, setIsAdminAuthed] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  const getFallbackImage = (item) => {
    const byId = menuFallbackData.find((x) => x.id === item.id)?.img;
    if (byId) return byId;
    const byName = menuFallbackData.find((x) => x.name.toLowerCase() === String(item.name || "").toLowerCase())?.img;
    if (byName) return byName;
    return menuFallbackData[0]?.img || "";
  };

  const isUsableImageUrl = (value) => {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (!trimmed) return false;
    if (trimmed.toLowerCase() === "null" || trimmed.toLowerCase() === "undefined") return false;
    return true;
  };

  const loadMenu = async () => {
    setItemsLoading(true);
    setItemsError("");
    try {
      const result = await api.get("/api/menu");
      const normalized = result.map((item) => ({
        ...item,
        id: item.id,
        name: item.name,
        price: Number(item.price),
        category: item.category || "General",
        tag: item.tag || (item.available ? "Available" : "Unavailable"),
        fallbackImg: getFallbackImage(item),
        img: isUsableImageUrl(item.image_url) ? item.image_url.trim() : getFallbackImage(item),
        available: item.available !== false,
      }));
      setItems(normalized.length ? normalized : menuFallbackData);
    } catch (error) {
      setItems(menuFallbackData);
      setItemsError("Backend not connected. Showing local menu data.");
    } finally {
      setItemsLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const onAdminNav = () => {
    setPage(isAdminAuthed ? "admin" : "adminLogin");
  };

  const onAdminLogin = async (username, password) => {
    try {
      const result = await api.post("/api/admin/login", { username, password });
      if (result.ok) {
        setIsAdminAuthed(true);
        setAdminUser(result.admin || null);
        setPage("admin");
        return true;
      }
      return false;
    } catch (error) {
      // Fallback login keeps admin panel usable during backend outages.
      const isDefaultCred =
        String(username).trim().toLowerCase() === "admin" &&
        String(password).trim() === "admin123";
      if (isDefaultCred) {
        setIsAdminAuthed(true);
        setAdminUser({ id: 0, username: "admin (offline)" });
        setPage("admin");
        return true;
      }
      throw error;
    }
  };

  const onAdminLogout = () => {
    setIsAdminAuthed(false);
    setAdminUser(null);
    setPage("home");
  };

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const inc = (id) => setCart((p) => p.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));
  const dec = (id) => setCart((p) => p.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)));
  const remove = (id) => setCart((p) => p.filter((x) => x.id !== id));
  const clear = () => setCart([]);

  const commonProps = { page, setPage, cartCount, onAdminNav, isAdminAuthed };

  return (
    <>
      {page === "home" && <Home {...commonProps} />}

      {page === "menu" && (
        <Menu
          {...commonProps}
          items={items}
          loading={itemsLoading}
          error={itemsError}
          onReload={loadMenu}
          onAdd={addToCart}
        />
      )}

      {page === "cart" && (
        <Cart
          {...commonProps}
          cart={cart}
          subtotal={subtotal}
          onInc={inc}
          onDec={dec}
          onRemove={remove}
          onClear={clear}
          onOrderPlaced={clear}
        />
      )}

      {(page === "adminLogin" || (page === "admin" && !isAdminAuthed)) && (
        <AdminLogin {...commonProps} onAdminLogin={onAdminLogin} />
      )}

      {page === "admin" && isAdminAuthed && (
        <AdminShell
          {...commonProps}
          adminUser={adminUser}
          onAdminLogout={onAdminLogout}
          onMenuRefresh={loadMenu}
        />
      )}
    </>
  );
}
