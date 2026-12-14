import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi.js";
import { StatePanel } from "../components/StatePanel.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { formatPrice, getProductImage } from "../utils/productUtils.js";

export function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useStore();
  useEffect(() => {
    let active = true;
    setLoading(true); setError(""); setProduct(null);
    getProductById(productId).then((item) => { if (active) setProduct(item); })
      .catch((reason) => { if (active) setError(reason.message || "Ошибка загрузки товара."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [productId]);
  if (loading) return <StatePanel title="Загружаем товар…" />;
  if (error) return <StatePanel title="Не удалось загрузить товар" tone="error">{error}</StatePanel>;
  if (!product) return <StatePanel title="Товар не найден"><Link className="text-link" to="/catalog">Вернуться в каталог</Link></StatePanel>;
  return <section className="detail-layout"><div className="detail-image"><img src={getProductImage(product.image)} alt={product.title} /></div><div className="detail-copy"><Link className="back-link" to="/catalog">← Каталог</Link><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><p className="detail-price">{formatPrice(product.price)} <small>/ {product.weight}</small></p><p>{product.description}</p><dl className="product-facts"><div><dt>Происхождение</dt><dd>{product.origin}</dd></div><div><dt>Вес упаковки</dt><dd>{product.weight}</dd></div></dl><button className="button" disabled={!product.isAvailable} onClick={() => addToCart(product.id)}>{product.isAvailable ? "Добавить в корзину" : "Временно нет в наличии"}</button></div></section>;
}
