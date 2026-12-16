const getKeywords = (product) => {
  if (Array.isArray(product.keywords)) {
    return product.keywords
  }
  return typeof product.keywords === "string" ? product.keywords.split(",") : []
}

export const getProductCategories = (products) => {
  return [...new Set(products.flatMap(getKeywords).map((keyword) => keyword.trim()).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second))
}

export const filterAndSortProducts = (
  products,
  { query = "", category = "all", sortBy = "featured" } = {}
) => {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  const matchingProducts = products.filter((product) => {
    const keywords = getKeywords(product)
    const matchesQuery = !normalizedQuery
      || [product.name, ...keywords].join(" ").toLocaleLowerCase().includes(normalizedQuery)
    const matchesCategory = category === "all" || keywords.includes(category)
    return matchesQuery && matchesCategory
  })

  if (sortBy === "price-low-high") {
    return matchingProducts.sort((first, second) => first.priceCents - second.priceCents)
  }
  if (sortBy === "price-high-low") {
    return matchingProducts.sort((first, second) => second.priceCents - first.priceCents)
  }
  if (sortBy === "rating") {
    return matchingProducts.sort((first, second) => second.rating.stars - first.rating.stars)
  }
  return matchingProducts
}
