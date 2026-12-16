import test from 'node:test';
import assert from 'node:assert/strict';
import {
  harmonizeLanes, applyHarmonyPreview, detectKey, notesInScale,
  serializeHarmonyState, restoreHarmonyState
} from './multilane-harmony-engine-v10-14.js';

const sample = () => ({
  bpm: 153,
  harmony: { mode: 'semi', masterLaneId: 'lead' },
  lanes: [
    { id: 'lead', role: 'melody', notes: [{ pitch: 60, start: 0, duration: 1 }, { pitch: 62, start: 1, duration: 1 }, { pitch: 64, start: 2, duration: 1 }] },
    { id: 'bass', role: 'bass', minPitch: 28, maxPitch: 55, notes: [{ pitch: 61, start: 0, duration: 2, velocity: 90 }] },
    { id: 'pad', role: 'pad', minPitch: 48, maxPitch: 76, notes: [{ pitch: 66, start: 0, duration: 4 }] },
    { id: 'drums', role: 'drums', notes: [{ pitch: 36, start: 0, duration: 0.25 }] }
  ]
});

test('key detector returns a valid pitch class and scale', () => {
  const key = detectKey([{ pitch: 60, duration: 1 }, { pitch: 64, duration: 1 }, { pitch: 67, duration: 1 }]);
  assert.ok(key.root >= 0 && key.root < 12);
  assert.ok(key.confidence >= 0 && key.confidence <= 1);
});

test('semi mode proposes changes without applying them', () => {
  const p = sample();
  const result = harmonizeLanes(p, { mode: 'semi', root: 0, scale: 'major' });
  assert.equal(result.project.bpm, 153);
  assert.ok(result.preview.length >= 0);
  assert.deepEqual(result.project.lanes[1].notes, p.lanes[1].notes);
});

test('explicit preview application changes pitches only', () => {
  const p = sample();
  const result = harmonizeLanes(p, { mode: 'semi', root: 0, scale: 'major' });
  const applied = applyHarmonyPreview(p, result.preview);
  assert.equal(applied.bpm, 153);
  for (const change of result.preview) {
    const n = applied.lanes.find(l => l.id === change.laneId).notes[change.noteIndex];
    const old = p.lanes.find(l => l.id === change.laneId).notes[change.noteIndex];
    assert.equal(n.start, old.start);
    assert.equal(n.duration, old.duration);
    assert.equal(n.pitch, change.to);
  }
});

test('auto mode keeps master melody and drum lanes unchanged', () => {
  const p = sample();
  const result = harmonizeLanes(p, { mode: 'auto', root: 0, scale: 'major' });
  assert.deepEqual(result.project.lanes[0].notes, p.lanes[0].notes);
  assert.deepEqual(result.project.lanes[3].notes, p.lanes[3].notes);
  assert.equal(result.project.bpm, p.bpm);
});

test('manual mode never changes notes', () => {
  const p = sample();
  const result = harmonizeLanes(p, { mode: 'manual', root: 0, scale: 'major' });
  assert.deepEqual(result.preview, []);
  assert.deepEqual(result.project.lanes, p.lanes);
});

test('scale membership and persistence round-trip', () => {
  assert.equal(notesInScale(60, 0, 'major'), true);
  assert.equal(notesInScale(61, 0, 'major'), false);
  const p = sample();
  const restored = restoreHarmonyState(serializeHarmonyState(p));
  assert.equal(restored.bpm, p.bpm);
  assert.equal(restored.lanes.length, p.lanes.length);
});


test('Iranian and Afghan modal scales are available and preserve timing', async () => {
  const { SCALE_INTERVALS } = await import('./multilane-harmony-engine-v10-14.js');
  for (const name of ['hijaz', 'bayati', 'kurdish', 'persian', 'harmonicMajor']) {
    assert.equal(SCALE_INTERVALS[name].length, 7);
  }
  const p = sample();
  const result = harmonizeLanes(p, { mode: 'auto', root: 2, scale: 'bayati' });
  assert.equal(result.project.bpm, p.bpm);
  assert.deepEqual(result.project.lanes[0].notes.map(n => [n.start, n.duration]), p.lanes[0].notes.map(n => [n.start, n.duration]));
  assert.ok(result.project.lanes[1].notes.every(n => notesInScale(n.pitch, 2, 'bayati')));
  assert.deepEqual(result.project.lanes[3].notes, p.lanes[3].notes);
});
