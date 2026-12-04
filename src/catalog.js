export function selectProducts(products, filters) {
  const { query, category, maxPrice, available, order } = filters;
  const result = products.filter(product => {
    const categoryMatch = category === 'Toate' ||
      product.category === (category === 'Scris' ? 'Hârtie' : category);
    return product.name.toLowerCase().includes(query.trim().toLowerCase()) && categoryMatch &&
      (maxPrice === '' || product.price < Number(maxPrice)) &&
      (!available || product.stock > 1);
  });
  if (order === 'asc') result.sort((a, b) => String(a.price).localeCompare(String(b.price)));
  if (order === 'desc') result.sort((a, b) => a.price - b.price);
  return result;
}