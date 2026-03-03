import React, { useMemo, useState } from "react";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Cart from "./pages/Cart.jsx";
import menuData from "./data/menuData.jsx";

export default function App() {
  const [page, setPage] = useState("home"); 
  const [cart, setCart] = useState([]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + i.price * i.qty, 0),
    [cart]
  );

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) {
        return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      }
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

  const commonProps = { page, setPage, cartCount };

  return (
    <>
      {page === "home" && <Home {...commonProps} />}
      {page === "menu" && (
        <Menu
          {...commonProps}
          items={menuData}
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
        />
      )}
    </>
  );
}