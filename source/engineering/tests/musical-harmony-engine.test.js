"use strict";
const assert = require("node:assert/strict");
const H = require("../musical-harmony-engine-v1.js");

assert.deepEqual(H.getScale(0, "major"), [0, 2, 4, 5, 7, 9, 11]);
assert.deepEqual(H.getScale(9, "naturalMinor"), [9, 11, 0, 2, 4, 5, 7]);
assert.equal(H.nearestScaleNote(61, H.getScale(0, "major")), 60);
assert.equal(H.nearestScaleNote(61, H.getScale(0, "major"), "up"), 62);
assert.equal(H.nearestScaleNote(61, H.getScale(0, "major"), "down"), 60);

const original = [60, 61, 64, 66, 67];
const harmonized = H.harmonize(original, {
  root: 0, scale: "major", interval: 3, direction: "up"
});
assert.deepEqual(harmonized, [64, 64, 67, 69, 71]);
assert.deepEqual(original, [60, 61, 64, 66, 67], "input notes must not be mutated");

const sourcePatterns = [
  { id: "lead", bpm: 153, notes: [60, 61, 63] },
  { id: "bass", bpm: 153, notes: [36, 38, 41] }
];
const aligned = H.alignPatterns(sourcePatterns, { root: 0, scale: "major" });
assert.deepEqual(aligned.map(p => p.bpm), [153, 153], "harmony alignment must never alter BPM");
assert.deepEqual(sourcePatterns[0].notes, [60, 61, 63], "source patterns must remain unchanged");
assert.equal(aligned[0].notes.length, sourcePatterns[0].notes.length);

assert.throws(() => H.getScale(12, "major"), RangeError);
assert.throws(() => H.getScale(0, "unknown"), RangeError);
assert.throws(() => H.harmonize([128], { root: 0 }), RangeError);
assert.throws(() => H.harmonize([60], { root: 0, interval: 0 }), RangeError);

console.log("musical-harmony-engine: 12 assertions passed");
