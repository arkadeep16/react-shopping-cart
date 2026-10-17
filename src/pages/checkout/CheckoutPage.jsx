import axios from 'axios'
import OrderSummery from './OrderSummery'
import PaymentSummery from './PaymentSummery'
import '../../components/checkout-header.css'
import './CheckoutPage.css'
import CheckoutHeader from '../../components/CheckoutHeader'
import { useEffect, useState } from 'react'


const CheckoutPage = ({ cartItems }) => {

     const [deliverOptions, setDeliveryOptions] = useState([])
     const [paymentSummery, setPaymentSummery] = useState(null)

     useEffect(() => {
          axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
               .then((res) => {
                    setDeliveryOptions(res.data);
               });

          axios.get('/api/payment-summary')
               .then((res) => {
                    setPaymentSummery(res.data)
               })

     }, [])

     return (
          <>
               <title>Checkout</title>
               <CheckoutHeader />

               <div className="checkout-page">
                    <div className="page-title">Review your order</div>

                    <div className="checkout-grid">
                         <OrderSummery cartItems={cartItems} deliverOptions={deliverOptions} />
                         <PaymentSummery paymentSummery={paymentSummery} />

                    </div>
               </div>
          </>
     )
}

export default CheckoutPage