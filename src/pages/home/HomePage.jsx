import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import './HomePage.css'
import Header from '../../components/Header.jsx'
import '../../components/header.css'
import ProductsGrid from './ProductsGrid.jsx'
function HomePage({ cart ,loadCart}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get('api/products');
      setProducts(response.data)
    }
   
    getHomeData()
  }, [])

  return (
    <>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  )
}

export default HomePage