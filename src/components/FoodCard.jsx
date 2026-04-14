import React from "react";

export default function FoodCard({ item, onAdd }) {
  const onImgError = (e) => {
    if (item.fallbackImg && e.currentTarget.src !== item.fallbackImg) {
      e.currentTarget.src = item.fallbackImg;
    }
  };

  return (
    <article className="card">
      <div className="card__top">
        <span className="badge">{item.tag}</span>
      </div>

      <div className="card__img">
        <img className="imgCover imgSmall" src={item.img} alt={item.name} onError={onImgError} />
      </div>

      <div className="card__body">
        <h3 className="h3">{item.name}</h3>
        <p className="muted">{item.category}</p>
        <p className="price">৳ {item.price}</p>
        <button className="btn btn--full" onClick={() => onAdd(item)}>Add to Cart</button>
      </div>
    </article>
  );
}