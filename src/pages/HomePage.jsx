import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext.jsx";
import { ProductGrid } from "../components/ProductGrid.jsx";
import { StatePanel } from "../components/StatePanel.jsx";
import { getProductImage } from "../utils/productUtils.js";

const heroFruits = ["apple.jpeg", "orange.jpeg", "grapes.jpeg", "strawberry.jpeg"];

export function HomePage() {
  const { products, loading, error, reloadProducts } = useProducts();

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Сезонный выбор · поставки от фермеров</p>
            <h1>Свежие фрукты — от сада до вашей двери</h1>
            <p className="hero-text">Отбираем спелые фрукты небольшими партиями и доставляем в день заказа.</p>
            <Link className="button button-primary" to="/catalog">Перейти в каталог</Link>
          </div>
          <div className="hero-illustration" aria-hidden="true">
            {heroFruits.map((fruit) => <img key={fruit} src={getProductImage(`images/fruits/${fruit}`)} alt="" />)}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">Фрукты&Ко</p><h2>Популярные фрукты</h2></div>
          <Link className="text-link" to="/catalog">Весь каталог →</Link>
        </div>
        {loading ? <StatePanel title="Загружаем каталог…">Пожалуйста, подождите.</StatePanel>
          : error ? <StatePanel title="Не удалось загрузить товары" tone="error" action="Повторить" onAction={reloadProducts}>{error}</StatePanel>
            : <ProductGrid products={products.slice(0, 4)} />}
      </section>

      <section className="callout-row">
        <div><p className="eyebrow">Удобный выбор</p><h2>Каталог с поиском и фильтрами</h2><p>Найдите нужный фрукт, отфильтруйте товары и соберите корзину.</p></div>
        <Link className="button button-secondary" to="/catalog">Открыть каталог</Link>
      </section>
    </>
  );
}
