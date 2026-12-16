export const getTrackingProgress = (orderTimeMs, estimatedDeliveryTimeMs, now = Date.now()) => {
  const orderTime = Number(orderTimeMs)
  const estimatedDeliveryTime = Number(estimatedDeliveryTimeMs)
  const currentTime = Number(now)

  if (![orderTime, estimatedDeliveryTime, currentTime].every(Number.isFinite)) {
    throw new TypeError("Tracking timestamps must be valid numbers")
  }

  const deliveryDuration = Math.max(0, estimatedDeliveryTime - orderTime)
  const progressPercent = deliveryDuration === 0
    ? (currentTime >= estimatedDeliveryTime ? 100 : 0)
    : Math.min(100, Math.max(0, ((currentTime - orderTime) / deliveryDuration) * 100))

  return {
    progressPercent,
    statusIndex: progressPercent >= 100 ? 2 : progressPercent >= 20 ? 1 : 0,
  }
}
