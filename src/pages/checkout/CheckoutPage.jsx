import axios from 'axios'
import OrderSummery from './OrderSummery'
import PaymentSummery from './PaymentSummery'
import '../../components/checkout-header.css'
import './CheckoutPage.css'
import CheckoutHeader from '../../components/CheckoutHeader'
import { useEffect, useState } from 'react'


const CheckoutPage = ({ cartItems, loadCart }) => {

     const [deliverOptions, setDeliveryOptions] = useState([])
     const [paymentSummery, setPaymentSummery] = useState(null)

     useEffect(() => {
          const fetchCheckoutData = async () => {
               let res = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
               setDeliveryOptions(res.data);

               res = await axios.get('/api/payment-summary')
               setPaymentSummery(res.data)
          }

          fetchCheckoutData()

     }, [cartItems])

     return (
          <>
               <title>Checkout</title>
               <CheckoutHeader />

               <div className="checkout-page">
                    <div className="page-title">Review your order</div>

                    <div className="checkout-grid">
                         <OrderSummery cartItems={cartItems} deliverOptions={deliverOptions} loadcart={loadCart} />
                         <PaymentSummery paymentSummery={paymentSummery} loadcart={loadCart} />

                    </div>
               </div>
          </>
     )
}

export default CheckoutPage