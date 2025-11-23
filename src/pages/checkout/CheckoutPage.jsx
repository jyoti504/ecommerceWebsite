import dayjs from 'dayjs'

import axios from 'axios'
import { useState, useEffect } from 'react'
 
import './checkoutPage.css'
import './checkout-header.css'
import OrderSummary from './OrderSummary'
import PaymentSummary from './PaymentSummary'
function CheckoutPage({ cart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummery, setPaymentSummery] = useState(null)
  useEffect(() => {
    axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
      .then((response) => {
        setDeliveryOptions(response.data)
        console.log(response.data)
      })
    axios.get('/api/payment-summary')
      .then((response) => {
        setPaymentSummery(response.data)
      })
  }, [])

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">3 items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />

       
          <PaymentSummary paymentSummery={paymentSummery}/>
        </div>
      </div>
    </>

  )
}

export default CheckoutPage