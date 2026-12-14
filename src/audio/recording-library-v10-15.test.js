import test from "node:test";
import assert from "node:assert/strict";
import { normalizeRecordingMetadata, RECORDING_CATEGORIES } from "./recording-library-v10-15.js";

test("recording metadata uses safe defaults and trims names", () => {
  const meta = normalizeRecordingMetadata({ name: "  برداشت اول  ", category: "وکال اصلی", createdAt: 1234 });
  assert.deepEqual(meta, { name: "برداشت اول", category: "وکال اصلی", createdAt: 1234 });
});

test("recording metadata rejects unsupported categories and bounds names", () => {
  const meta = normalizeRecordingMetadata({ name: "ن".repeat(120), category: "unknown", createdAt: -1 });
  assert.equal(meta.name.length, 80);
  assert.equal(meta.category, "ایده");
  assert.ok(meta.createdAt > 0);
});

test("recording library exposes the expected Persian categories", () => {
  assert.deepEqual(RECORDING_CATEGORIES, ["ایده", "وکال اصلی", "بک‌وکال", "ادلیب", "ساز", "متفرقه"]);
});
