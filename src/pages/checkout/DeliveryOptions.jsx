import dayjs from "dayjs"
import { formatMoney } from "../../utils/money"
import axios from "axios"

const DeliveryOptions = ({ deliverOptions, cartItem, loadcart }) => {

    return (
        <>
            <div className="delivery-options">
                <div className="delivery-options-title">
                    Choose a delivery option:
                </div>
                {
                    deliverOptions.map((item) => {
                        const updateDeliveryOption = async () => {
                            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                                deliveryOptionId : item.id
                            })
                            await loadcart();
                        }
                        return (
                            <div key={item.id} className="delivery-option" onClick={updateDeliveryOption}>
                                <input type="radio" checked={item.id === cartItem.deliveryOptionId}
                                    onChange={()=>{}}
                                    className="delivery-option-input"
                                    name={`delivery-option-${cartItem.productId}`} />
                                <div>
                                    <div className="delivery-option-date">
                                        {dayjs(item.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
                                    </div>
                                    <div className="delivery-option-price">
                                        {
                                            item.priceCents > 0 ? `${formatMoney(item.priceCents)} - Shipping` : `FREE shipping`
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }


            </div>
        </>
    )
}

export default DeliveryOptions