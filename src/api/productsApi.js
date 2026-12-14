const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");
const PRODUCTS_URL = API_BASE_URL
  ? `${API_BASE_URL}/products`
  : `${import.meta.env.BASE_URL}products.json`;

let cachedProducts = null;
let productsRequest = null;

async function readJsonResponse(response) {
  if (!response.ok) {
    throw new Error(`Ошибка запроса: HTTP ${response.status}`);
  }
  return response.json();
}

export async function getProducts({ forceRefresh = false } = {}) {
  if (forceRefresh) {
    cachedProducts = null;
    productsRequest = null;
  }
  if (cachedProducts) return cachedProducts;
  if (productsRequest) return productsRequest;

  productsRequest = fetch(PRODUCTS_URL, {
    headers: { Accept: "application/json" },
  })
    .then(readJsonResponse)
    .then((data) => {
      if (!Array.isArray(data)) {
        throw new TypeError("API каталога должен вернуть массив товаров.");
      }
      cachedProducts = data;
      return cachedProducts;
    })
    .catch((error) => {
      productsRequest = null;
      throw error;
    });

  return productsRequest;
}

export async function getProductById(productId) {
  if (API_BASE_URL) {
    const response = await fetch(
      `${API_BASE_URL}/products/${encodeURIComponent(productId)}`,
      { headers: { Accept: "application/json" } },
    );
    return readJsonResponse(response);
  }

  const products = await getProducts();
  return products.find((product) => String(product.id) === String(productId)) ?? null;
}

/** Mock-режим имитирует ответ сервера; VITE_API_BASE_URL включает настоящие POST-запросы. */
export async function submitOrder(order) {
  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    });
    return readJsonResponse(response);
  }

  await new Promise((resolve) => window.setTimeout(resolve, 500));
  return {
    success: true,
    orderId: `DEMO-${Date.now()}`,
    receivedAt: new Date().toISOString(),
  };
}
