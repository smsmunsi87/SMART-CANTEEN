import React from "react";

export default function DiscountBanner({ onGoMenu }) {
  return (
    <section className="banner">
      <div>
        <h2 className="h2">Get up to 20% OFF with coupons</h2>
        <p className="muted">
          Use coupon code <b>DIU20</b> at checkout.
        </p>
      </div>
      <button className="btn" onClick={onGoMenu}>Explore Menu</button>
    </section>
  );
}