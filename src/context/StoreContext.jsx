import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);
const readSaved = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readSaved("fruit-shop-cart", []));
  const [favorites, setFavorites] = useState(() => readSaved("fruit-shop-favorites", []));
  const [promoCode, setPromoCode] = useState("");
  useEffect(() => localStorage.setItem("fruit-shop-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("fruit-shop-favorites", JSON.stringify(favorites)), [favorites]);

  const value = useMemo(() => ({
    cart, favorites, promoCode, setPromoCode,
    addToCart(id) {
      setCart((items) => items.some((item) => item.id === id)
        ? items.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { id, quantity: 1 }]);
    },
    changeQuantity(id, amount) {
      setCart((items) => items.map((item) => item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
    },
    removeFromCart(id) { setCart((items) => items.filter((item) => item.id !== id)); },
    clearCart() { setCart([]); },
    toggleFavorite(id) {
      setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
    },
  }), [cart, favorites, promoCode]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore должен вызываться внутри StoreProvider.");
  return context;
}
