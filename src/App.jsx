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

  const loadCart = async () => {
    const res = await axios.get('/api/cart-items?expand=product')
    setCartItems(res.data);
  }

  useEffect(() => {
    loadCart()
  }, [])

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage cartItems={cartItems} loadCart={loadCart} />}></Route>
        <Route path='/checkout' element={<CheckoutPage cartItems={cartItems} loadCart={loadCart} />}></Route>
        <Route path='/orders' element={<OrdersPage cartItems={cartItems} />}></Route>
        <Route path='/tracking' element={<TrackingPage />}></Route>

      </Routes>

    </>
  )
}

export default App
