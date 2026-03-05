import React, { useMemo, useState } from "react";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Cart from "./pages/Cart.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";

// ✅ IMPORTANT: Your folder is "Admin" (capital A)
import AdminShell from "./pages/Admin/AdminShell.jsx";

import menuData from "./data/menuData.jsx";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  // Admin authentication state (frontend demo)
  const [isAdminAuthed, setIsAdminAuthed] = useState(false);

  // Demo credentials (change later to real backend auth)
  const ADMIN_USER = "admin";
  const ADMIN_PASS = "admin123";

  const onAdminNav = () => {
    setPage(isAdminAuthed ? "admin" : "adminLogin");
  };

  const onAdminLogin = (username, password) => {
    const ok = username === ADMIN_USER && password === ADMIN_PASS;
    if (ok) {
      setIsAdminAuthed(true);
      setPage("admin");
    }
    return ok;
  };

  const onAdminLogout = () => {
    setIsAdminAuthed(false);
    setPage("home");
  };

  // Cart calculations
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  // Cart actions
  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const inc = (id) => setCart((p) => p.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));

  const dec = (id) =>
    setCart((p) =>
      p
        .map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
        .filter((x) => x.qty > 0)
    );

  const remove = (id) => setCart((p) => p.filter((x) => x.id !== id));
  const clear = () => setCart([]);

  const commonProps = { page, setPage, cartCount, onAdminNav, isAdminAuthed };

  return (
    <>
      {page === "home" && <Home {...commonProps} />}

      {page === "menu" && <Menu {...commonProps} items={menuData} onAdd={addToCart} />}

      {page === "cart" && (
        <Cart
          {...commonProps}
          cart={cart}
          subtotal={subtotal}
          onInc={inc}
          onDec={dec}
          onRemove={remove}
          onClear={clear}
        />
      )}

      {/* Admin Login */}
      {(page === "adminLogin" || (page === "admin" && !isAdminAuthed)) && (
        <AdminLogin {...commonProps} onAdminLogin={onAdminLogin} />
      )}

      {/* Admin Panel */}
      {page === "admin" && isAdminAuthed && (
        <AdminShell {...commonProps} onAdminLogout={onAdminLogout} />
      )}
    </>
  );
}