import axios from 'axios'
import Header from '../../components/Header'
import "./HomePage.css"
import '../../../starting-code/data/products'
import { useEffect, useState } from 'react'
import ProductsGrid from './ProductsGrid'
import { filterAndSortProducts, getProductCategories } from '../../utils/productFilters'


const HomePage = ({ cartItems, loadCart, searchQuery, onSearchQueryChange }) => {
     const [productRequest, setProductRequest] = useState(null)
     const [retryCount, setRetryCount] = useState(0)
     const [category, setCategory] = useState('all')
     const [sortBy, setSortBy] = useState('featured')
     const requestKey = String(retryCount)


     useEffect(() => {
          const controller = new AbortController()
          axios.get('/api/products', { signal: controller.signal })
               .then((response) => {
                    if (!controller.signal.aborted) {
                         setProductRequest({ key: requestKey, products: response.data })
                    }
               })
               .catch(() => {
                    if (!controller.signal.aborted) {
                         setProductRequest({
                              key: requestKey,
                              error: 'Could not load products. Please try again.',
                         })
                    }
               })

          return () => controller.abort()
     }, [requestKey])

     const currentRequest = productRequest?.key === requestKey ? productRequest : null
     const products = currentRequest?.products ?? []
     const productsLoading = !currentRequest
     const productsError = currentRequest?.error

     const categories = getProductCategories(products)
     const filteredProducts = filterAndSortProducts(products, { query: searchQuery, category, sortBy })

     return (
          <>
               <title>Ecommerce Project</title>
               <Header cartItems={cartItems} searchQuery={searchQuery} onSearchQueryChange={onSearchQueryChange} />

               <div className="home-page">
                    {productsLoading ? (
                         <div className="products-loading" role="status" aria-live="polite" aria-busy="true">
                              <span className="products-loading-spinner" aria-hidden="true" />
                              Loading products…
                         </div>
                    ) : productsError ? (
                         <div className="products-load-error" role="alert">
                              <p>{productsError}</p>
                              <button
                                   className="button-secondary"
                                   type="button"
                                   onClick={() => setRetryCount((count) => count + 1)}
                              >
                                   Try again
                              </button>
                         </div>
                    ) : (
                         <>
                              <section className="product-controls" aria-label="Product filters">
                                   <label>
                                        Category
                                        <select value={category} onChange={(event) => setCategory(event.target.value)}>
                                             <option value="all">All categories</option>
                                             {categories.map((productCategory) => (
                                                  <option key={productCategory} value={productCategory}>
                                                       {productCategory.charAt(0).toUpperCase() + productCategory.slice(1)}
                                                  </option>
                                             ))}
                                        </select>
                                   </label>

                                   <label>
                                        Sort by
                                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                                             <option value="featured">Featured</option>
                                             <option value="price-low-high">Price: Low to high</option>
                                             <option value="price-high-low">Price: High to low</option>
                                             <option value="rating">Top rated</option>
                                        </select>
                                   </label>

                                   <p className="product-results-count" role="status" aria-live="polite">
                                        Showing {filteredProducts.length} of {products.length} products
                                   </p>
                              </section>

                              {filteredProducts.length > 0 ? (
                                   <ProductsGrid products={filteredProducts} loadCart={loadCart} />
                              ) : (
                                   <p className="no-products-message" role="status">
                                        No products match your search and filters.
                                   </p>
                              )}
                         </>
                    )}
               </div>
          </>
     )
}

export default HomePage