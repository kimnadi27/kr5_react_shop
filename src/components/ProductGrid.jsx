import { ProductCard } from "./ProductCard.jsx";
export function ProductGrid({ products }) {
  if (!products.length) return <p className="empty-result">По вашему запросу ничего не найдено.</p>;
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
