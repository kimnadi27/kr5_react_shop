import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { submitOrder } from "../api/productsApi.js";
import { StatePanel } from "../components/StatePanel.jsx";
import { useProducts } from "../context/ProductsContext.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { calculateCart, formatPrice, validateOrder } from "../utils/productUtils.js";

const initialValues = { name: "", email: "", phone: "", comment: "", agreement: false };
export function OrderPage() {
  const { products } = useProducts();
  const { cart, clearCart, promoCode } = useStore();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [sending, setSending] = useState(false);
  const [order, setOrder] = useState(null);
  const summary = calculateCart(cart, products, promoCode);
  function update(event) { const { name, value, checked, type } = event.target; setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value })); }
  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateOrder(values); setErrors(nextErrors); setServerError("");
    if (Object.keys(nextErrors).length || !summary.items.length) return;
    setSending(true);
    try {
      const result = await submitOrder({ customer: values, items: summary.items.map(({ id, quantity }) => ({ id, quantity })), total: summary.total });
      setOrder(result); clearCart();
    } catch (reason) { setServerError(reason.message || "Не удалось отправить заказ. Попробуйте ещё раз."); }
    finally { setSending(false); }
  }
  if (order) return <section className="section-block"><StatePanel title="Спасибо! Заказ принят."><span>Номер заказа: <strong>{order.orderId}</strong></span><br /><Link className="text-link" to="/catalog">Продолжить покупки</Link></StatePanel></section>;
  if (!summary.items.length) return <section className="section-block"><StatePanel title="В корзине нет товаров"><Link className="button" to="/catalog">Выбрать товары</Link></StatePanel></section>;
  return <section className="section-block form-page"><div className="section-heading"><div><span className="eyebrow">Последний шаг</span><h1>Оформление заказа</h1></div></div><div className="cart-layout"><form className="order-form" onSubmit={handleSubmit} noValidate>
    <FormInput name="name" label="Ваше имя" value={values.name} error={errors.name} onChange={update} autoComplete="name" />
    <FormInput name="email" label="Электронная почта" type="email" value={values.email} error={errors.email} onChange={update} autoComplete="email" />
    <FormInput name="phone" label="Телефон" type="tel" value={values.phone} error={errors.phone} onChange={update} autoComplete="tel" placeholder="+7 999 123-45-67" />
    <label className="form-field"><span>Комментарий к заказу <small>(необязательно)</small></span><textarea name="comment" value={values.comment} onChange={update} rows="4" /></label>
    <label className="agreement-field"><input type="checkbox" name="agreement" checked={values.agreement} onChange={update} /><span>Согласен на обработку данных для оформления учебного заказа.</span></label>{errors.agreement && <p className="field-error">{errors.agreement}</p>}
    {serverError && <p className="form-alert" role="alert">{serverError}</p>}<button className="button" disabled={sending}>{sending ? "Отправляем…" : "Подтвердить заказ"}</button>
  </form><aside className="order-summary"><h2>Итого к оплате</h2>{summary.items.map((item) => <div className="summary-line" key={item.id}><span>{item.title} × {item.quantity}</span><span>{formatPrice(item.price * item.quantity)}</span></div>)}<div className="summary-line summary-total"><strong>Всего</strong><strong>{formatPrice(summary.total)}</strong></div><p className="muted">Демонстрационный заказ. Реальная оплата не производится.</p></aside></div></section>;
}

function FormInput({ name, label, error, ...props }) {
  const id = `order-${name}`;
  return <label className="form-field" htmlFor={id}><span>{label}</span><input id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />{error && <small className="field-error" id={`${id}-error`}>{error}</small>}</label>;
}
