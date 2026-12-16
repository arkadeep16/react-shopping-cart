import { formatMoney } from "../../utils/money"
import dayjs from "dayjs"
import { Fragment } from "react"
import { Link } from "react-router"

const OrdersGrid = ({orders}) => {
    return (
        <>
            <div className="orders-grid">

                {
                    orders.map((orderItem) => {
                        return (
                                <div key={orderItem.id} className="order-container">

                                    <div className="order-header">
                                        <div className="order-header-left-section">
                                            <div className="order-date">
                                                <div className="order-header-label">Order Placed:</div>
                                                <div>{dayjs(orderItem.orderTimeMs).format('MMMM D')}</div>
                                            </div>
                                            <div className="order-total">
                                                <div className="order-header-label">Total:</div>
                                                <div>{formatMoney(orderItem.totalCostCents)}</div>
                                            </div>
                                        </div>

                                        <div className="order-header-right-section">
                                            <div className="order-header-label">Order ID:</div>
                                            <div>{orderItem.id}</div>
                                        </div>
                                    </div>


                                    <div className="order-details-grid">

                                        {
                                            orderItem.products.map((item) => {
                                                return (
                                                    <Fragment key={item.productId}>
                                                        <div className="product-image-container">
                                                            <img src={item.product.image} />
                                                        </div>

                                                        <div className="product-details">
                                                            <div className="product-name">
                                                                {item.product.name}
                                                            </div>
                                                            <div className="product-delivery-date">
                                                                Arriving on: {dayjs(item.estimatedDeliveryTimeMs).format('MMMM D')}
                                                            </div>
                                                            <div className="product-quantity">
                                                                Quantity: {item.quantity}
                                                            </div>
                                                            <button className="buy-again-button button-primary">
                                                                <img className="buy-again-icon" src="images/icons/buy-again.png" />
                                                                <span className="buy-again-message">Add to Cart</span>
                                                            </button>
                                                        </div>

                                                        <div className="product-actions">
                                                            <Link
                                                                className="track-package-button button-secondary"
                                                                to={`/tracking/${orderItem.id}/${item.productId}`}
                                                            >
                                                                Track package
                                                            </Link>
                                                        </div>

                                                    </Fragment>
                                                )
                                            })
                                        }


                                    </div>
                                </div>
                        )
                    })
                }


               
            </div>
        </>
    )
}

export default OrdersGrid