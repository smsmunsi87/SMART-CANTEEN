import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { api } from "../lib/api.js";

export default function Cart({
  page,
  setPage,
  cartCount,
  onAdminNav,
  isAdminAuthed,
  cart,
  subtotal,
  onInc,
  onDec,
  onRemove,
  onClear,
  onOrderPlaced,
}) {
  const [coupon, setCoupon] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [transactionId, setTransactionId] = useState("");
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const code = coupon.trim().toUpperCase();
  const discount = code === "DIU20" ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal - discount);
  const serviceCharge = 0;
  const grandTotal = useMemo(() => total + serviceCharge, [total, serviceCharge]);

  const placeOrder = async () => {
    if (cart.length === 0) return;
    setPlacing(true);
    setError("");
    setMessage("");

    try {
      const result = await api.post("/api/orders", {
        customer_name: customerName,
        customer_phone: customerPhone,
        items: cart,
        total_price: grandTotal,
        payment: {
          method: paymentMethod,
          transaction_id: transactionId || null,
        },
      });

      setMessage(`Order placed successfully. Token number: ${result.token}`);
      setCustomerName("");
      setCustomerPhone("");
      setTransactionId("");
      setCoupon("");
      onOrderPlaced?.();
    } catch (err) {
      setError(err.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <main className="page">
      <Navbar page={page} setPage={setPage} cartCount={cartCount} onAdminNav={onAdminNav} isAdminAuthed={isAdminAuthed} />
      <section className="section">
        <div className="section__head">
          <h2 className="h2">Your Cart</h2>
          <button className="btn btn--ghost" onClick={() => setPage("menu")}>Back to Menu</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty">
            <div className="empty__icon">🛒</div>
            <h3 className="h3">Cart is empty</h3>
            <p className="muted">Add some items from menu.</p>
            <button className="btn" onClick={() => setPage("menu")}>Go to Menu</button>
          </div>
        ) : (
          <div className="cartLayout">
            <div className="cartList">
              {cart.map((item) => (
                <div key={item.id} className="cartRow">
                  <img
                    className="cartImg"
                    src={item.img}
                    alt={item.name}
                    onError={(e) => {
                      if (item.fallbackImg && e.currentTarget.src !== item.fallbackImg) {
                        e.currentTarget.src = item.fallbackImg;
                      }
                    }}
                  />
                  <div className="cartInfo">
                    <div className="cartTitle">{item.name}</div>
                    <div className="muted">৳ {item.price} each</div>
                  </div>

                  <div className="qty">
                    <button className="qtyBtn" onClick={() => onDec(item.id)}>-</button>
                    <span className="qtyNum">{item.qty}</span>
                    <button className="qtyBtn" onClick={() => onInc(item.id)}>+</button>
                  </div>

                  <div className="cartRight">
                    <div className="price">৳ {item.price * item.qty}</div>
                    <button className="linkDanger" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
              ))}
              <button className="btn btn--ghost" onClick={onClear}>Clear Cart</button>
            </div>

            <aside className="summary">
              <h3 className="h3">Summary</h3>

              <div className="sumRow">
                <span className="muted">Subtotal</span>
                <b>৳ {subtotal}</b>
              </div>

              <div className="sumRow">
                <span className="muted">Coupon</span>
                <b>- ৳ {discount}</b>
              </div>

              <div className="sumRow sumTotal">
                <span>Total</span>
                <b>৳ {grandTotal}</b>
              </div>

              <div className="couponBox" style={{ display: "grid", gap: 10 }}>
                <input
                  className="input"
                  placeholder="Enter coupon (DIU20)"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <input className="input" placeholder="Customer name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                <input className="input" placeholder="Phone number" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
                <select className="input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <option>Cash</option>
                  <option>bKash</option>
                  <option>Nagad</option>
                  <option>Rocket</option>
                </select>
                {paymentMethod !== "Cash" && (
                  <input
                    className="input"
                    placeholder="Transaction ID"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                  />
                )}
                <p className="muted small">Tip: use <b>DIU20</b> for 20% off.</p>
              </div>

              {message && <div className="pill" style={{ marginTop: 12 }}>✅ {message}</div>}
              {error && <div className="pill" style={{ marginTop: 12 }}>❗ {error}</div>}

              <button className="btn btn--full" onClick={placeOrder} disabled={placing}>
                {placing ? "Processing..." : "Proceed to Payment"}
              </button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
