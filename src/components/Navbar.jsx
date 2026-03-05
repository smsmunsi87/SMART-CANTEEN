import React from "react";

export default function Navbar({ page, setPage, cartCount, onAdminNav, isAdminAuthed }) {
  return (
    <header className="nav">
      <div className="nav__inner">
        <div className="brand" onClick={() => setPage("home")} role="button" tabIndex={0}>
          <span className="brand__logo">🍽️</span>
          <span className="brand__text">Smart Canteen</span>
        </div>

        <nav className="nav__links">
          <button className={`navBtn ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>
            Home
          </button>
          <button className={`navBtn ${page === "menu" ? "active" : ""}`} onClick={() => setPage("menu")}>
            Menu
          </button>
          <button className={`navBtn ${page === "cart" ? "active" : ""}`} onClick={() => setPage("cart")}>
            Cart <span className="pillCount">{cartCount}</span>
          </button>

          {/* Admin portal button (after Cart) */}
          <button
            className={`navBtn ${page === "admin" || page === "adminLogin" ? "active" : ""}`}
            onClick={() => (onAdminNav ? onAdminNav() : setPage("adminLogin"))}
            title="Admin Portal"
          >
            Admin {isAdminAuthed ? "✅" : "🔒"}
          </button>
        </nav>
      </div>
    </header>
  );
}