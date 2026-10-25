import { formatMoney } from "../../utils/money"
import dayjs from "dayjs"
import DeliveryOptions from "./DeliveryOptions"
import axios from "axios"

const OrderSummery = ({ deliverOptions, cartItems, loadcart }) => {
    return (
        <>
            <div className="order-summary">
                {
                    deliverOptions.length > 0 && cartItems.map((cartItem) => {
                        const selectedDeliveryOption = deliverOptions.find((deliverOption) => {
                            return deliverOption.id === cartItem.deliveryOptionId
                        })

                        const deleteItem = async () => {

                            await axios.delete(`/api/cart-items/${cartItem.productId}`)
                            await loadcart();

                        }
                        return (
                            <div key={cartItem.productId} className="cart-item-container" >
                                <div className="delivery-date">
                                    Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                </div>

                                <div className="cart-item-details-grid">
                                    <img className="product-image"
                                        src={cartItem.product.image} />

                                    <div className="cart-item-details">
                                        <div className="product-name">
                                            {cartItem.product.name}
                                        </div>
                                        <div className="product-price">
                                            {formatMoney(cartItem.product.priceCents)}
                                        </div>
                                        <div className="product-quantity">
                                            <span>
                                                Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                            </span>
                                            <span className="update-quantity-link link-primary">
                                                Update
                                            </span>
                                            <span className="delete-quantity-link link-primary" onClick={deleteItem}>
                                                Delete
                                            </span>
                                        </div>
                                    </div>
                                    <DeliveryOptions deliverOptions={deliverOptions} cartItem={cartItem} loadcart={loadcart} />

                                </div>
                            </div>
                        )
                    })
                }


            </div >
        </>
    )
}

export default OrderSummery