import "./header.css";
import { Link, useNavigate } from "react-router";

const Header = ({ cartItems, searchQuery, onSearchQueryChange }) => {
     const navigate = useNavigate()

     let totalQuantity = 0;
     cartItems.forEach((item) => {
          totalQuantity = totalQuantity + item.quantity
     })

     const submitSearch = (event) => {
          event.preventDefault()
          navigate('/')
     }

     return (
          <>
               <div className="header">
                    <div className="left-section">
                         <Link to="/" className="header-link">
                              <img className="logo"
                                   src="images/logo-white.png" />
                              <img className="mobile-logo"
                                   src="images/mobile-logo-white.png" />
                         </Link>
                    </div>

                    <form className="middle-section" onSubmit={submitSearch}>
                         <input
                              className="search-bar"
                              type="search"
                              placeholder="Search products"
                              aria-label="Search products"
                              value={searchQuery}
                              onChange={(event) => onSearchQueryChange(event.target.value)}
                         />

                         <button className="search-button" type="submit" aria-label="Submit product search">
                              <img className="search-icon" src="images/icons/search-icon.png" />
                         </button>
                    </form>

                    <div className="right-section">
                         <Link className="orders-link header-link" to="/orders">

                              <span className="orders-text">Orders</span>
                         </Link>

                         <Link className="cart-link header-link" to="/checkout">
                              <img className="cart-icon" src="images/icons/cart-icon.png" />
                              <div className="cart-quantity">{totalQuantity}</div>
                              <div className="cart-text">Cart</div>
                         </Link>
                    </div>
               </div>
          </>
     )
}

export default Header