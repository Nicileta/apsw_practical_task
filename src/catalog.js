export function selectProducts(products, filters) {
  const { query, category, maxPrice, available, order } = filters;
  const result = products.filter(product => {
    const categoryMatch = category === 'Toate' || product.category === category;
    return product.name.toLowerCase().includes(query.trim().toLowerCase()) && categoryMatch &&
      (maxPrice === '' || product.price <= Number(maxPrice)) &&
      (!available || product.stock > 0);
  });
  if (order === 'asc') result.sort((a, b) => a.price - b.price);
  if (order === 'desc') result.sort((a, b) => b.price - a.price);
  return result;
}