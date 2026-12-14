export function getProductImage(path) {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, "")}`;
}

export function formatPrice(price) {
  return `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;
}

export function filterAndSortProducts(products, { query, category, sort }) {
  const normalizedQuery = query.trim().toLocaleLowerCase("ru");
  const filtered = products.filter((product) => {
    const matchesName = product.title.toLocaleLowerCase("ru").includes(normalizedQuery);
    const matchesCategory = category === "all" || product.category === category;
    return matchesName && matchesCategory;
  });

  if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "title-asc") return [...filtered].sort((a, b) => a.title.localeCompare(b.title, "ru"));
  return filtered;
}

export function calculateCart(cart, products, promoCode = "") {
  const items = cart.map((cartItem) => {
    const product = products.find((entry) => entry.id === cartItem.id);
    return product ? { ...product, quantity: cartItem.quantity } : null;
  }).filter(Boolean);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = promoCode === "FRUIT10" ? Math.round(subtotal * 0.1) : 0;
  return { items, subtotal, discount, total: subtotal - discount };
}

export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Укажите имя (не менее двух символов).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Введите корректный адрес e-mail.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "").length;
  if (phoneDigits < 10 || phoneDigits > 15) {
    errors.phone = "Введите телефон с 10–15 цифрами.";
  }
  if (!values.agreement) errors.agreement = "Необходимо подтвердить согласие.";
  return errors;
}
