import { createContext, useContext } from "react";

export const ProductsContext = createContext(null);

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error("useProducts должен использоваться внутри App.");
  return context;
}
