import Header from "../components/Header"
import "./Tracking.css"
import { Link, useParams } from "react-router"
import { useEffect, useState } from "react"
import axios from "axios"
import dayjs from "dayjs"
import { getTrackingProgress } from "../utils/tracking"

const trackingStages = ["Preparing", "Shipped", "Delivered"]

const TrackingPage = ({ cartItems, searchQuery, onSearchQueryChange }) => {
     const { orderId, productId } = useParams()
     const [retryCount, setRetryCount] = useState(0)
     const [requestState, setRequestState] = useState(null)
     const [now, setNow] = useState(() => Date.now())
     const requestKey = orderId && productId ? `${orderId}/${productId}/${retryCount}` : ""

     useEffect(() => {
          if (!orderId || !productId) {
               return
          }

          const controller = new AbortController()
          axios.get(`/api/orders/${orderId}?expand=products`, { signal: controller.signal })
               .then((response) => {
                    if (!controller.signal.aborted) {
                         setRequestState({ key: requestKey, order: response.data, error: "" })
                    }
               })
               .catch((requestError) => {
                    if (controller.signal.aborted) {
                         return
                    }
                    setRequestState({
                         key: requestKey,
                         order: null,
                         error: requestError.response?.status === 404
                              ? "Order not found."
                              : "Could not load tracking details. Please try again.",
                    })
               })
          return () => controller.abort()
     }, [orderId, productId, requestKey])

     useEffect(() => {
          const timer = setInterval(() => setNow(Date.now()), 60_000)
          return () => clearInterval(timer)
     }, [])

     const currentRequest = requestState?.key === requestKey ? requestState : null
     const order = currentRequest?.order
     const loading = Boolean(requestKey) && !currentRequest
     const error = currentRequest?.error
     const trackedProduct = order?.products?.find((item) => item.productId === productId)
     const trackingProgress = trackedProduct
          ? getTrackingProgress(order.orderTimeMs, trackedProduct.estimatedDeliveryTimeMs, now)
          : null

     return (
          <>
               <title>Tracking</title>
               <Header
                    cartItems={cartItems}
                    searchQuery={searchQuery}
                    onSearchQueryChange={onSearchQueryChange}
               />

               <main className="tracking-page">
                    <div className="order-tracking">
                         <Link className="back-to-orders-link link-primary" to="/orders">
                              View all orders
                         </Link>

                         {loading ? (
                              <p role="status">Loading tracking details…</p>
                         ) : error ? (
                              <div role="alert">
                                   <p>{error}</p>
                                   <button
                                        className="button-secondary"
                                        type="button"
                                        onClick={() => setRetryCount((count) => count + 1)}
                                   >
                                        Try again
                                   </button>
                              </div>
                         ) : !orderId || !productId ? (
                              <p>Select a package from your <Link to="/orders">orders</Link> to view tracking.</p>
                         ) : !trackedProduct ? (
                              <p role="alert">That product was not found in this order.</p>
                         ) : (
                              <>
                                   <p className="delivery-date">
                                        Arriving on {dayjs(Number(trackedProduct.estimatedDeliveryTimeMs)).format("dddd, MMMM D")}
                                   </p>
                                   <p className="product-info">{trackedProduct.product.name}</p>
                                   <p className="product-info">Quantity: {trackedProduct.quantity}</p>
                                   <img className="product-image" src={trackedProduct.product.image} alt={trackedProduct.product.name} />

                                   <div className="progress-labels-container">
                                        {trackingStages.map((stage, index) => (
                                             <span
                                                  className={[
                                                       "progress-label",
                                                       index < trackingProgress.statusIndex ? "completed-status" : "",
                                                       index === trackingProgress.statusIndex ? "current-status" : "",
                                                  ].filter(Boolean).join(" ")}
                                                  key={stage}
                                             >
                                                  {stage}
                                             </span>
                                        ))}
                                   </div>

                                   <div
                                        className="progress-bar-container"
                                        role="progressbar"
                                        aria-label="Estimated delivery progress"
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-valuenow={Math.round(trackingProgress.progressPercent)}
                                   >
                                        <div
                                             className="progress-bar"
                                             style={{ width: `${trackingProgress.progressPercent}%` }}
                                        />
                                   </div>
                                   <p className="tracking-note">
                                        Demo tracking status is estimated from the order date and delivery estimate.
                                   </p>
                              </>
                         )}
                    </div>
               </main>
          </>
     )
}

export default TrackingPage