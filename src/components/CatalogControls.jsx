export function CatalogControls({ query, setQuery, category, setCategory, sort, setSort, products }) {
  const categories = [...new Set(products.map((product) => product.category))];
  return <div className="catalog-controls">
    <label className="search-field"><span className="visually-hidden">Поиск по названию</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти фрукт…" /><span aria-hidden="true">⌕</span></label>
    <label><span className="visually-hidden">Категория</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">Все категории</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label><span className="visually-hidden">Сортировка</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="default">Сначала популярные</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="title-asc">По названию</option></select></label>
  </div>;
}
