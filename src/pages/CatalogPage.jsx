import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { CatalogControls } from "../components/CatalogControls.jsx";
import { ProductGrid } from "../components/ProductGrid.jsx";
import { StatePanel } from "../components/StatePanel.jsx";
import { useProducts } from "../context/ProductsContext.jsx";
import { filterAndSortProducts } from "../utils/productUtils.js";

export function CatalogPage() {
  const { category: routeCategory } = useParams();
  const { products, loading, error, reloadProducts } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(routeCategory || "all");
  const [sort, setSort] = useState("default");
  const filtered = useMemo(() => filterAndSortProducts(products, { query, category, sort }), [products, query, category, sort]);
  return <section className="section-block catalog-page"><div className="section-heading"><div><span className="eyebrow">Выбирайте любимое</span><h1>Каталог фруктов</h1></div><span className="result-count">Найдено: {filtered.length}</span></div>
    <CatalogControls {...{ query, setQuery, category, setCategory, sort, setSort, products }} />
    {loading ? <StatePanel title="Загружаем каталог…">Скоро покажем все товары.</StatePanel> : error ? <StatePanel title="Ошибка загрузки" tone="error" action="Повторить" onAction={reloadProducts}>{error}</StatePanel> : <ProductGrid products={filtered} />}
  </section>;
}
