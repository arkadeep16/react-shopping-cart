import axios from 'axios'
import './App.css'
import HomePage from './pages/home/HomePage'
import { Route, Routes } from 'react-router'
import CheckoutPage from './pages/checkout/CheckoutPage'
import OrdersPage from './pages/orders/OrdersPage'
import TrackingPage from './pages/TrackingPage'
import { useEffect, useState } from 'react'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [cartLoading, setCartLoading] = useState(true)
  const [cartError, setCartError] = useState('')
  const [cartVersion, setCartVersion] = useState(0)

  const loadCart = async () => {
    setCartLoading(true)
    setCartError('')
    try {
      const res = await axios.get('/api/cart-items?expand=product')
      setCartItems(res.data)
      setCartVersion((version) => version + 1)
    } catch (error) {
      setCartError('Could not load your cart. Please try again.')
      throw error
    } finally {
      setCartLoading(false)
    }
  }

  useEffect(() => {
    loadCart().catch((error) => console.error('Unable to load cart:', error))
  }, [])

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage cartItems={cartItems} loadCart={loadCart} searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />}></Route>
        <Route
          path='/checkout'
          element={
            <CheckoutPage
              cartItems={cartItems}
              cartLoading={cartLoading}
              cartError={cartError}
              cartVersion={cartVersion}
              loadCart={loadCart}
            />
          }
        ></Route>
        <Route path='/orders' element={<OrdersPage cartItems={cartItems} searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />}></Route>
        <Route path='/tracking' element={<TrackingPage cartItems={cartItems} searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />}></Route>
        <Route path='/tracking/:orderId/:productId' element={<TrackingPage cartItems={cartItems} searchQuery={searchQuery} onSearchQueryChange={setSearchQuery} />}></Route>

      </Routes>

    </>
  )
}

export default App
