import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useStore } from "../context/StoreContext.jsx";
import { getProductImage } from "../utils/productUtils.js";

export function AppLayout() {
  const { cart } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const navClass = ({ isActive }) => `nav-link${isActive ? " is-current" : ""}`;

  return (
    <div className="app-shell" style={{ backgroundImage: `url("${getProductImage("images/fruit-background.svg")}")` }}>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label="Фрукты&Ко — главная"><span className="brand-mark" aria-hidden="true" />Фрукты&Ко</Link>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "Закрыть" : "Меню"}</button>
          <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="site-nav" aria-label="Основная навигация">
            <NavLink to="/" end className={navClass} onClick={() => setMenuOpen(false)}>Главная</NavLink>
            <NavLink to="/catalog" className={navClass} onClick={() => setMenuOpen(false)}>Каталог</NavLink>
            <NavLink to="/contacts" className={navClass} onClick={() => setMenuOpen(false)}>Контакты</NavLink>
            <NavLink to="/cart" className={({ isActive }) => `${navClass({ isActive })} cart-link`} onClick={() => setMenuOpen(false)}>Корзина <span className="cart-count">{count}</span></NavLink>
          </nav>
        </div>
      </header>
      <main className="page-main"><Outlet /></main>
      <footer className="site-footer">
        <div className="container footer-inner"><span>© 2026 Фрукты&amp;Ко · Учебный проект</span><span>Фронтенд и бэкенд разработка · ЭФБО-04-25</span></div>
      </footer>
    </div>
  );
}
