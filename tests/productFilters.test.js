import test from "node:test"
import assert from "node:assert/strict"
import { filterAndSortProducts, getProductCategories } from "../src/utils/productFilters.js"

const products = [
  { id: "socks", name: "Cotton Socks", keywords: ["apparel", "sports"], priceCents: 500, rating: { stars: 4 } },
  { id: "ball", name: "Basketball", keywords: ["sports"], priceCents: 1500, rating: { stars: 5 } },
  { id: "mug", name: "Coffee Mug", keywords: ["kitchen"], priceCents: 900, rating: { stars: 3 } },
]

test("search matches product names and keywords without case sensitivity", () => {
  assert.deepEqual(
    filterAndSortProducts(products, { query: "SPORTS" }).map((product) => product.id),
    ["socks", "ball"]
  )
})

test("category and search filters apply together", () => {
  assert.deepEqual(
    filterAndSortProducts(products, { query: "cotton", category: "apparel" }).map((product) => product.id),
    ["socks"]
  )
  assert.deepEqual(filterAndSortProducts(products, { query: "missing" }), [])
})

test("sorting orders by price and rating without changing the source array", () => {
  assert.deepEqual(
    filterAndSortProducts(products, { sortBy: "price-low-high" }).map((product) => product.id),
    ["socks", "mug", "ball"]
  )
  assert.deepEqual(
    filterAndSortProducts(products, { sortBy: "price-high-low" }).map((product) => product.id),
    ["ball", "mug", "socks"]
  )
  assert.deepEqual(
    filterAndSortProducts(products, { sortBy: "rating" }).map((product) => product.id),
    ["ball", "socks", "mug"]
  )
  assert.equal(products[0].id, "socks")
})

test("categories are unique and support the API string representation", () => {
  assert.deepEqual(
    getProductCategories([
      { keywords: ["sports", "apparel"] },
      { keywords: "apparel,kitchen" },
    ]),
    ["apparel", "kitchen", "sports"]
  )
})
