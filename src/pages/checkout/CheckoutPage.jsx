import axios from 'axios'
import OrderSummery from './OrderSummery'
import PaymentSummery from './PaymentSummery'
import '../../components/checkout-header.css'
import './CheckoutPage.css'
import CheckoutHeader from '../../components/CheckoutHeader'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'


const CheckoutPage = ({ cartItems, cartLoading, cartError, cartVersion, loadCart }) => {

     const [checkoutData, setCheckoutData] = useState(null)
     const [retryCount, setRetryCount] = useState(0)
     const hasCartItems = cartItems.length > 0
     const cartSignature = cartItems
          .map((item) => `${item.productId}:${item.quantity}:${item.deliveryOptionId}`)
          .join('|')
     const requestKey = `${cartVersion}:${cartSignature}:${retryCount}`

     useEffect(() => {
          if (cartLoading || !hasCartItems) {
               return
          }

          const controller = new AbortController()
          Promise.all([
               axios.get('/api/delivery-options?expand=estimatedDeliveryTime', { signal: controller.signal }),
               axios.get('/api/payment-summary', { signal: controller.signal }),
          ])
               .then(([deliveryResponse, paymentResponse]) => {
                    if (!controller.signal.aborted) {
                         setCheckoutData({
                              key: requestKey,
                              deliveryOptions: deliveryResponse.data,
                              paymentSummary: paymentResponse.data,
                         })
                    }
               })
               .catch(() => {
                    if (!controller.signal.aborted) {
                         setCheckoutData({
                              key: requestKey,
                              error: 'Could not load checkout details. Please try again.',
                         })
                    }
               })

          return () => controller.abort()
     }, [cartLoading, hasCartItems, requestKey])

     const currentCheckoutData = checkoutData?.key === requestKey ? checkoutData : null
     const checkoutLoading = hasCartItems && !cartLoading && !currentCheckoutData
     const checkoutError = currentCheckoutData?.error
     const retryCartLoad = () => {
          loadCart().catch((error) => console.error('Unable to reload cart:', error))
     }

     return (
          <>
               <title>Checkout</title>
               <CheckoutHeader cartItems={cartItems} cartLoading={cartLoading} />

               <div className="checkout-page">
                    <div className="page-title">Review your order</div>

                    {cartLoading ? (
                         <div className="checkout-state" role="status" aria-live="polite" aria-busy="true">
                              <span className="checkout-spinner" aria-hidden="true" />
                              Loading your cart…
                         </div>
                    ) : cartError ? (
                         <div className="checkout-state checkout-error" role="alert">
                              <p>{cartError}</p>
                              <button className="button-secondary" type="button" onClick={retryCartLoad}>
                                   Try again
                              </button>
                         </div>
                    ) : !hasCartItems ? (
                         <div className="checkout-state empty-cart" role="status">
                              <h2>Your cart is empty</h2>
                              <p>Add a product before continuing to checkout.</p>
                              <Link className="continue-shopping-button button-primary" to="/">
                                   Continue shopping
                              </Link>
                         </div>
                    ) : checkoutLoading ? (
                         <div className="checkout-state" role="status" aria-live="polite" aria-busy="true">
                              <span className="checkout-spinner" aria-hidden="true" />
                              Loading checkout details…
                         </div>
                    ) : checkoutError ? (
                         <div className="checkout-state checkout-error" role="alert">
                              <p>{checkoutError}</p>
                              <button className="button-secondary" type="button" onClick={() => setRetryCount((count) => count + 1)}>
                                   Try again
                              </button>
                         </div>
                    ) : (
                         <div className="checkout-grid">
                              <OrderSummery
                                   cartItems={cartItems}
                                   deliverOptions={currentCheckoutData.deliveryOptions}
                                   loadcart={loadCart}
                              />
                              <PaymentSummery
                                   paymentSummery={currentCheckoutData.paymentSummary}
                                   loadcart={loadCart}
                              />
                         </div>
                    )}
               </div>
          </>
     )
}

export default CheckoutPage