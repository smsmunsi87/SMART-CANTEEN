import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ page, setPage, cartCount, onAdminNav, isAdminAuthed, items, onAdd }) {
  const categories = useMemo(() => ["All", ...new Set(items.map((i) => i.category))], [items]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const okCat = cat === "All" ? true : i.category === cat;
      const okQ = i.name.toLowerCase().includes(q.toLowerCase());
      return okCat && okQ;
    });
  }, [items, cat, q]);

  return (
    <main className="page">
      
<Navbar page={page} setPage={setPage} cartCount={cartCount} onAdminNav={onAdminNav} isAdminAuthed={isAdminAuthed} />
      <section className="section">
        <div className="section__head">
          <h2 className="h2">Menu</h2>
          <button className="btn btn--ghost" onClick={() => setPage("cart")}>
            View Cart <span className="pillCount">{cartCount}</span>
          </button>
        </div>

        <div className="filters">
          <input
            className="input"
            placeholder="Search food..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="chips">
            {categories.map((c) => (
              <button key={c} className={`chip ${cat === c ? "chip--active" : ""}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid3">
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      </section>
    </main>
  );
}