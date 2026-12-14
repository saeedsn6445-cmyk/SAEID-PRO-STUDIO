const assert = require("node:assert/strict");
const engine = require("../sample-editing-engine-v10-23.js");
const normalized = engine.normalize({
  sampleTrimStart: 0.2, sampleTrimEnd: 0.7,
  sampleAttack: 0.03, sampleDecay: 0.2,
  sampleSustain: 0.45, sampleRelease: 0.1
});
assert.deepEqual(normalized, {
  sampleTrimStart: 0.2, sampleTrimEnd: 0.7,
  sampleAttack: 0.03, sampleDecay: 0.2,
  sampleSustain: 0.45, sampleRelease: 0.1
});
assert.deepEqual(engine.normalize({ sampleTrimStart: 0.9, sampleTrimEnd: 0.1 }).sampleTrimEnd, 0.91);
const window = engine.playbackWindow({ duration: 10 }, normalized, 2);
assert.ok(Math.abs(window.offset - 2) < 1e-9);
assert.ok(Math.abs(window.sourceDuration - 5) < 1e-9);
assert.ok(Math.abs(window.playbackDuration - 2.5) < 1e-9);
assert.equal(window.playbackRate, 2);
const events = [];
const param = {
  cancelScheduledValues: t => events.push(["cancel", t]),
  setValueAtTime: (v, t) => events.push(["set", v, t]),
  linearRampToValueAtTime: (v, t) => events.push(["ramp", v, t])
};
engine.scheduleEnvelope(param, 4, 1, {
  sampleAttack: 0.1, sampleDecay: 0.2, sampleSustain: 0.5, sampleRelease: 0.15
});
assert.deepEqual(events[0], ["cancel", 4]);
assert.ok(events.some(e => e[0] === "ramp" && e[1] === 1 && e[2] === 4.1));
assert.ok(events.some(e => e[0] === "ramp" && e[1] === 0.5 && e[2] === 4.3));
assert.ok(events.some(e => e[0] === "ramp" && e[1] === 0 && e[2] === 5));
console.log("PASS sample trim window and ADSR envelope scheduling");
