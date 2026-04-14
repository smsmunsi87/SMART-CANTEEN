import React from "react";
import Navbar from "../components/Navbar.jsx";
import DiscountBanner from "../components/DiscountBanner.jsx";
import heroImg from "../assets/hero-canteen.jpg";

export default function Menu({ page, setPage, cartCount, onAdminNav, isAdminAuthed, items, onAdd }) {
  return (
    <main className="page">
      <Navbar 
  page={page} 
  setPage={setPage} 
  cartCount={cartCount} 
  onAdminNav={onAdminNav} 
  isAdminAuthed={isAdminAuthed} 
/>
      <section className="hero">
        <div className="hero__content">
          <p className="pill">DIU Smart Canteen • Quick Order • Token System</p>
          <h1 className="h1">
            Order food faster, <span className="gradText">skip the line</span>.
          </h1>
          <p className="lead">
            Browse menu, apply coupons, choose payment method, and track your order status.
          </p>

          <div className="hero__cta">
            <button className="btn btn--lg" onClick={() => setPage("menu")}>Explore Menu</button>
            <button className="btn btn--ghost btn--lg" onClick={() => setPage("cart")}>Go to Cart</button>
          </div>

          <div className="stats">
            <div className="stat">
              <p className="stat__num">50+</p>
              <p className="stat__label">Menu Items</p>
            </div>
            <div className="stat">
              <p className="stat__num">10–15 min</p>
              <p className="stat__label">Avg Prep Time</p>
            </div>
            <div className="stat">
              <p className="stat__num">Coupons</p>
              <p className="stat__label">Auto Discount</p>
            </div>
          </div>
        </div>

        <div className="hero__card">
          <div className="hero__imgPlaceholder">
            <img className="imgCover" src={heroImg} alt="Smart Canteen" />
          </div>

          <div className="hero__mini">
            <div className="miniRow"><span className="dot dot--green" /> <span>Live Order Status</span></div>
            <div className="miniRow"><span className="dot dot--blue" /> <span>Cash / bKash / Nagad</span></div>
            <div className="miniRow"><span className="dot dot--orange" /> <span>Token Pickup System</span></div>
          </div>
        </div>
      </section>

      <DiscountBanner onGoMenu={() => setPage("menu")} />

      <section className="cta">
        <div>
          <h2 className="h2">Ready to order?</h2>
          <p className="muted">Open the menu and place your order in seconds.</p>
        </div>
        <button className="btn btn--lg" onClick={() => setPage("menu")}>Go to Menu</button>
      </section>
    </main>
  );
}