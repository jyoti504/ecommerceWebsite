import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import HomePage from './pages/home/HomePage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import OrdersPage from './pages/orders/OrdersPage'

function App() {
  const [cart, setCart] = useState([]);

      const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data)
    }

  
  useEffect(() => {
    loadCart()
  }, [])

  return (
    <Routes>
      <Route path='/' element={<HomePage cart={cart} loadCart={loadCart}/>} />
      <Route path='/checkout' element={<CheckoutPage cart={cart} loadCart={loadCart}/>} />
      <Route path='/orders' element={<OrdersPage cart={cart} />} />

    </Routes>

  )
}

export default App
