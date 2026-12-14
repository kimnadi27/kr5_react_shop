import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { formatPrice, getProductImage } from "../utils/productUtils.js";

export function ProductCard({ product }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const favorite = favorites.includes(product.id);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timeoutId = window.setTimeout(() => setAdded(false), 1200);
    return () => window.clearTimeout(timeoutId);
  }, [added]);

  function handleAddToCart() {
    addToCart(product.id);
    setAdded(true);
  }

  return <article className="product-card">
    <div className="product-image-wrap"><Link to={`/catalog/${product.id}`} aria-label={`Открыть ${product.title}`}>
      <img className="product-image" src={getProductImage(product.image)} alt={product.title} loading="lazy" />
    </Link><button className={`favorite-button ${favorite ? "is-favorite" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label={favorite ? "Убрать из избранного" : "В избранное"}>{favorite ? "♥" : "♡"}</button></div>
    <div className="product-card-body"><span className="eyebrow">{product.category}</span><h3><Link to={`/catalog/${product.id}`}>{product.title}</Link></h3>
      <div className="product-card-bottom"><strong>{formatPrice(product.price)}</strong><button className={`button button-small${added ? " is-added" : ""}`} aria-live="polite" disabled={!product.isAvailable} onClick={handleAddToCart}>{!product.isAvailable ? "Нет в наличии" : added ? "Добавлено ✓" : "В корзину"}</button></div>
    </div>
  </article>;
}
