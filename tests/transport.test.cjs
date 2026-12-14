const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('audio-engine-v10.js', 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const Engine = sandbox.window.SaeidTransportEngine;

function context(currentTime) { return { currentTime }; }
const engine = new Engine({ bpm: () => 120, swing: () => 0, loopSteps: () => 64, lookAhead: 0.12 });
engine.start(context(0), 0.05);
let events = [];
engine.pump(context(0), event => events.push(event));
assert.deepEqual(events.map(x => x.step), [0]);
assert.equal(events[0].time, 0.05);
engine.pause(context(0.02));
assert.equal(engine.running, false);
assert.ok(Math.abs(engine.pausedRemaining - 0.155) < 1e-9);
engine.resume(context(1));
assert.ok(Math.abs(engine.nextTime - 1.155) < 1e-9);
engine.pump(context(1.1), event => events.push(event));
assert.deepEqual(events.slice(1).map(x => x.step), [1]);
engine.stop();
assert.equal(engine.step, 0);
assert.equal(engine.running, false);

const loop = new Engine({ bpm: () => 300, swing: () => 0, loopSteps: () => 16, lookAhead: 1 });
loop.start(context(0), 0);
const steps = [];
loop.pump(context(0), event => steps.push(event.step));
assert.ok(steps.length > 16);
assert.deepEqual(steps.slice(0, 17), Array.from({ length: 17 }, (_, i) => i % 16));
console.log('PASS transport pause/resume, stop reset, and loop wrap');
