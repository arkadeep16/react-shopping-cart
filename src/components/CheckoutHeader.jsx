import { Link } from "react-router"
import "./checkout-header.css"

const CheckoutHeader = ({ cartItems, cartLoading }) => {
     const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

     return (
          <>
               <div className="checkout-header">
                    <div className="header-content">
                         <div className="checkout-header-left-section">
                              <Link to="/">
                                   <img className="logo" src="images/logo.png" />
                                   <img className="mobile-logo" src="images/mobile-logo.png" />
                              </Link>
                         </div>

                         <div className="checkout-header-middle-section">
                              Checkout (
                              <Link className="return-to-home-link" to="/" aria-live="polite">
                                   {cartLoading ? (
                                        <span className="checkout-loading-label">
                                             <span className="checkout-spinner" aria-hidden="true" />
                                             Loading cart
                                        </span>
                                   ) : (
                                        `${totalItems} ${totalItems === 1 ? "item" : "items"}`
                                   )}
                              </Link>
                              )
                         </div>

                         <div className="checkout-header-right-section">
                              <img src="images/icons/checkout-lock-icon.png" />
                         </div>
                    </div>
               </div>
          </>
     )
}

export default CheckoutHeader