import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";

export default function Cart({ page, setPage, cartCount, onAdminNav, isAdminAuthed, cart, subtotal, onInc, onDec, onRemove, onClear }) {
  const [coupon, setCoupon] = useState("");
  const code = coupon.trim().toUpperCase();

  const discount = code === "DIU20" ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal - discount);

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
                  <img className="cartImg" src={item.img} alt={item.name} />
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
                <b>৳ {total}</b>
              </div>

              <div className="couponBox">
                <input
                  className="input"
                  placeholder="Enter coupon (DIU20)"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <p className="muted small">Tip: use <b>DIU20</b> for 20% off.</p>
              </div>

              <button className="btn btn--full" onClick={() => alert("Checkout UI done! Next: Payment page ✅")}>
                Proceed to Payment
              </button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}