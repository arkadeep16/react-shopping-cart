import test from "node:test"
import assert from "node:assert/strict"
import { getTrackingProgress } from "../src/utils/tracking.js"

test("tracking progresses from preparing to shipped and delivered based on the ETA", () => {
  assert.deepEqual(getTrackingProgress(0, 1000, -100), {
    progressPercent: 0,
    statusIndex: 0,
  })
  assert.deepEqual(getTrackingProgress(0, 1000, 200), {
    progressPercent: 20,
    statusIndex: 1,
  })
  assert.deepEqual(getTrackingProgress(0, 1000, 1000), {
    progressPercent: 100,
    statusIndex: 2,
  })
})

test("tracking progress clamps to the order and delivery time bounds", () => {
  assert.equal(getTrackingProgress(100, 200, 50).progressPercent, 0)
  assert.equal(getTrackingProgress(100, 200, 300).progressPercent, 100)
  assert.equal(getTrackingProgress(100, 100, 100).statusIndex, 2)
})

test("tracking rejects invalid timestamps", () => {
  assert.throws(() => getTrackingProgress("invalid", 100), TypeError)
})
