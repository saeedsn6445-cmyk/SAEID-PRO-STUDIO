import test from "node:test";
import assert from "node:assert/strict";
import { createStudioHarmonyProject, runStudioHarmonyPass } from "./studio-harmony-adapter-v10-14.js";

const snapshot = () => ({
  bpm: 153, key: "C", rootMidi: 37,
  pattern: [Array(16).fill(false), Array(16).fill(false), Array(16).fill(false), Array.from({ length: 16 }, (_, i) => i % 4 === 0)],
  notes: Array.from({ length: 8 }, (_, r) => Array.from({ length: 16 }, (_, i) => r === 3 && i % 4 === 0))
});

test("studio adapter maps active bass steps and preserves source timing", () => {
  const p = createStudioHarmonyProject(snapshot(), { mode: "semi", root: 0, scale: "major" });
  assert.equal(p.bpm, 153);
  assert.equal(p.lanes.find(x => x.id === "bass").notes.length, 4);
  assert.deepEqual(p.lanes.find(x => x.id === "bass").notes.map(x => x.start), [0, 4, 8, 12]);
});

test("semi-auto produces a non-destructive bass map", () => {
  const source = snapshot();
  const result = runStudioHarmonyPass(source, { mode: "semi", root: 0, scale: "major" });
  assert.equal(result.project.bpm, source.bpm);
  assert.deepEqual(source.pattern[3], snapshot().pattern[3]);
  for (const note of result.project.lanes.find(x => x.id === "bass").notes) {
    assert.ok(note.start === 0 || note.start === 4 || note.start === 8 || note.start === 12);
    assert.equal(note.duration, 1);
  }
});

test("auto mode returns a playable map while manual mode remains unchanged", () => {
  const source = snapshot();
  const auto = runStudioHarmonyPass(source, { mode: "auto", root: 0, scale: "major" });
  assert.equal(Object.keys(auto.bassMap).length, 4);
  const manual = runStudioHarmonyPass(source, { mode: "manual", root: 0, scale: "major" });
  assert.deepEqual(manual.bassMap, Object.fromEntries([0,4,8,12].map(step => [step, 37 + (step % 8 === 6 ? 7 : 0)])));
});
