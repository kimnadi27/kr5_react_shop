import { Link } from "react-router-dom";
import { StatePanel } from "../components/StatePanel.jsx";
import { useProducts } from "../context/ProductsContext.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { calculateCart, formatPrice, getProductImage } from "../utils/productUtils.js";
import { useState } from "react";

export function CartPage() {
  const { products } = useProducts();
  const { cart, changeQuantity, removeFromCart, promoCode, setPromoCode } = useStore();
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMessage, setPromoMessage] = useState("");
  const summary = calculateCart(cart, products, promoCode);
  if (!summary.items.length) return <section className="section-block"><StatePanel title="Корзина пока пуста"><Link className="button" to="/catalog">Перейти к покупкам</Link></StatePanel></section>;
  return <section className="section-block"><div className="section-heading"><div><span className="eyebrow">Ваш выбор</span><h1>Корзина</h1></div></div><div className="cart-layout"><div className="cart-items">{summary.items.map((item) => <article className="cart-item" key={item.id}><img src={getProductImage(item.image)} alt={item.title} /><div className="cart-item-info"><Link to={`/catalog/${item.id}`}><strong>{item.title}</strong></Link><span>{formatPrice(item.price)} / {item.weight}</span><button className="remove-button" onClick={() => removeFromCart(item.id)}>Удалить</button></div><div className="quantity-control"><button aria-label="Уменьшить количество" onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button aria-label="Увеличить количество" onClick={() => changeQuantity(item.id, 1)}>+</button></div><strong>{formatPrice(item.price * item.quantity)}</strong></article>)}</div>
    <aside className="order-summary"><h2>Ваш заказ</h2><label className="promo-field">Промокод<div><input value={promoInput} onChange={(event) => setPromoInput(event.target.value.toUpperCase())} placeholder="Например, FRUIT10" /><button className="button button-small" onClick={() => { const code = promoInput.trim(); setPromoCode(code === "FRUIT10" ? code : ""); setPromoMessage(code === "FRUIT10" ? "Скидка 10% применена." : "Промокод не найден."); }}>Применить</button></div></label>{promoMessage && <p className={promoCode ? "success-text" : "error-text"} role="status">{promoMessage}</p>}<div className="summary-line"><span>Товары</span><span>{formatPrice(summary.subtotal)}</span></div>{summary.discount > 0 && <div className="summary-line discount-line"><span>Скидка</span><span>−{formatPrice(summary.discount)}</span></div>}<div className="summary-line summary-total"><strong>Итого</strong><strong>{formatPrice(summary.total)}</strong></div><Link className="button button-full" to="/order">Оформить заказ</Link><p className="muted">Промокод для демонстрации: FRUIT10</p></aside></div></section>;
}
