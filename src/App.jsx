import { useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { getProducts } from "./api/productsApi.js";
import { ProductsContext } from "./context/ProductsContext.jsx";
import { StoreProvider } from "./context/StoreContext.jsx";
import { AppLayout } from "./components/AppLayout.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { CatalogPage } from "./pages/CatalogPage.jsx";
import { ProductPage } from "./pages/ProductPage.jsx";
import { CartPage } from "./pages/CartPage.jsx";
import { OrderPage } from "./pages/OrderPage.jsx";
import { ContactsPage } from "./pages/ContactsPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadNumber, setReloadNumber] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setLoading(true);
    setError("");

    getProducts({ forceRefresh: reloadNumber > 0 })
      .then((data) => {
        if (isCurrent) setProducts(data);
      })
      .catch((requestError) => {
        if (isCurrent) setError(requestError.message || "Не удалось загрузить каталог.");
      })
      .finally(() => {
        if (isCurrent) setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [reloadNumber]);

  const productsContextValue = useMemo(
    () => ({
      products,
      loading,
      error,
      reloadProducts: () => setReloadNumber((value) => value + 1),
    }),
    [products, loading, error],
  );

  return (
    <ProductsContext.Provider value={productsContextValue}>
      <StoreProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="catalog" element={<CatalogPage />} />
            <Route path="catalog/:productId" element={<ProductPage />} />
            <Route path="category/:category" element={<CatalogPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="order" element={<OrderPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </ProductsContext.Provider>
  );
}
