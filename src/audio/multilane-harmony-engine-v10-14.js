/**
 * SAEID PRO STUDIO — Multi-lane Harmony Engine (V10.14)
 * Pure, offline MIDI-note harmony utilities. Does not alter tempo or event timing.
 * CommonJS-free ES module; safe to import from browser or Node.
 */

export const SCALE_INTERVALS = Object.freeze({
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
  pentatonicMajor: [0, 2, 4, 7, 9],
  pentatonicMinor: [0, 3, 5, 7, 10],
  // 12-TET approximations of common Iranian/Afghan modal colors.
  hijaz: [0, 1, 4, 5, 7, 8, 11],
  bayati: [0, 2, 3, 6, 7, 9, 10],
  kurdish: [0, 2, 3, 5, 7, 9, 10],
  persian: [0, 1, 4, 5, 6, 8, 11],
  harmonicMajor: [0, 2, 4, 5, 7, 8, 11]
});

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const mod = (n, m) => ((n % m) + m) % m;
const isFiniteNumber = n => typeof n === 'number' && Number.isFinite(n);

export function normalizeNote(note) {
  if (!note || !isFiniteNumber(note.pitch)) return null;
  const start = isFiniteNumber(note.start) ? note.start : 0;
  const duration = isFiniteNumber(note.duration) ? Math.max(0, note.duration) : 1;
  return { ...note, pitch: clamp(Math.round(note.pitch), 0, 127), start, duration };
}

export function notesInScale(pitch, root, scale = 'minor') {
  const intervals = SCALE_INTERVALS[scale] || SCALE_INTERVALS.minor;
  return intervals.includes(mod(pitch - root, 12));
}

export function nearestScalePitch(pitch, root, scale = 'minor', low = 0, high = 127) {
  const candidates = [];
  for (let p = Math.max(0, low); p <= Math.min(127, high); p++) {
    if (notesInScale(p, root, scale)) candidates.push(p);
  }
  if (!candidates.length) return clamp(Math.round(pitch), 0, 127);
  return candidates.reduce((best, p) => {
    const d = Math.abs(p - pitch), bd = Math.abs(best - pitch);
    return d < bd || (d === bd && mod(p - root, 12) < mod(best - root, 12)) ? p : best;
  }, candidates[0]);
}

/** Estimate tonic by weighted pitch-class fit. Returns {root, scale, confidence}. */
export function detectKey(notes, preferredScale = 'minor') {
  const valid = (notes || []).map(normalizeNote).filter(Boolean);
  if (!valid.length) return { root: 0, scale: preferredScale, confidence: 0 };
  const histogram = Array(12).fill(0);
  for (const n of valid) histogram[mod(n.pitch, 12)] += Math.max(0.1, n.duration) * (n.velocity == null ? 1 : clamp(n.velocity, 1, 127) / 96);
  let best = { root: 0, scale: preferredScale, score: -Infinity };
  for (const scale of Object.keys(SCALE_INTERVALS)) {
    const intervals = SCALE_INTERVALS[scale];
    for (let root = 0; root < 12; root++) {
      let inScore = 0, outScore = 0;
      for (let pc = 0; pc < 12; pc++) {
        if (intervals.includes(mod(pc - root, 12))) inScore += histogram[pc];
        else outScore += histogram[pc];
      }
      const score = inScore - outScore * 0.65;
      if (score > best.score) best = { root, scale, score };
    }
  }
  const total = histogram.reduce((a, b) => a + b, 0) || 1;
  return { root: best.root, scale: best.scale, confidence: clamp((best.score / total + 0.65) / 1.65, 0, 1) };
}

function chordPitchClasses(root, quality = 'triad') {
  const intervals = quality === 'maqam' ? [0, 3, 7] : quality === 'seventh' ? [0, 4, 7, 10] :
    quality === 'sus2' ? [0, 2, 7] :
    quality === 'sus4' ? [0, 5, 7] :
    quality === 'minor' ? [0, 3, 7] : [0, 4, 7];
  return intervals.map(i => mod(root + i, 12));
}

function nearestChordPitch(pitch, pcs, low, high) {
  let best = clamp(Math.round(pitch), low, high), distance = Infinity;
  for (let p = low; p <= high; p++) {
    if (!pcs.includes(mod(p, 12))) continue;
    const d = Math.abs(p - pitch);
    if (d < distance) { best = p; distance = d; }
  }
  return best;
}

function mapLanePitch(note, lane, context) {
  const low = clamp(Number.isInteger(lane.minPitch) ? lane.minPitch : 0, 0, 127);
  const high = clamp(Number.isInteger(lane.maxPitch) ? lane.maxPitch : 127, low, 127);
  const role = lane.role || 'accompaniment';
  if (role === 'drums' || lane.harmonyEnabled === false) return note.pitch;
  if (role === 'bass') {
    const target = nearestScalePitch(note.pitch, context.root, context.scale, low, high);
    return clamp(target, low, high);
  }
  if (role === 'chords' || role === 'pad') {
    const maqamScale = ['hijaz', 'bayati', 'kurdish', 'persian'].includes(context.scale);
    const pcs = chordPitchClasses(context.root, lane.chordQuality || (maqamScale ? 'maqam' : 'triad'));
    return nearestChordPitch(note.pitch, pcs, low, high);
  }
  return clamp(nearestScalePitch(note.pitch, context.root, context.scale, low, high), low, high);
}

/**
 * Returns an immutable preview. Event start/duration/velocity and project BPM are preserved.
 * mode: 'auto' | 'semi' | 'manual'. Manual never proposes pitch changes.
 */
export function harmonizeLanes(project, options = {}) {
  const mode = options.mode || project?.harmony?.mode || 'semi';
  const bpm = project?.bpm;
  const lanes = Array.isArray(project?.lanes) ? project.lanes : [];
  const master = lanes.find(l => l.id === (options.masterLaneId || project?.harmony?.masterLaneId)) || lanes.find(l => l.role === 'melody');
  const sourceNotes = (master?.notes || []).map(normalizeNote).filter(Boolean);
  const detected = options.root == null ? detectKey(sourceNotes, options.scale || 'minor') :
    { root: mod(options.root, 12), scale: options.scale || 'minor', confidence: 1 };
  const context = { root: detected.root, scale: detected.scale };
  const changes = [];
  const nextLanes = lanes.map(lane => {
    const notes = (lane.notes || []).map(normalizeNote).filter(Boolean);
    if (mode === 'manual' || lane.id === master?.id || lane.harmonyEnabled === false) {
      return { ...lane, notes: notes.map(n => ({ ...n })) };
    }
    const nextNotes = notes.map((note, index) => {
      const pitch = mapLanePitch(note, lane, context);
      if (pitch !== note.pitch) changes.push({ laneId: lane.id, noteIndex: index, from: note.pitch, to: pitch });
      return { ...note, pitch: mode === 'auto' ? pitch : note.pitch };
    });
    return { ...lane, notes: nextNotes };
  });
  return {
    project: { ...project, bpm, lanes: nextLanes, harmony: { ...(project?.harmony || {}), mode, root: context.root, scale: context.scale, confidence: detected.confidence } },
    preview: changes,
    context,
    applied: mode === 'auto',
    invariants: { bpmUnchanged: true, timingUnchanged: true, masterMelodyUnchanged: true }
  };
}

/** Apply a semi-automatic preview explicitly; no timing or tempo fields are touched. */
export function applyHarmonyPreview(project, preview) {
  const lanes = (project?.lanes || []).map(l => ({ ...l, notes: (l.notes || []).map(n => ({ ...n })) }));
  for (const change of preview || []) {
    const lane = lanes.find(l => l.id === change.laneId);
    if (lane?.notes?.[change.noteIndex]) lane.notes[change.noteIndex].pitch = change.to;
  }
  return { ...project, lanes };
}

/** Versioned JSON-safe lane state helpers for project persistence/migration. */
export function serializeHarmonyState(project) {
  return JSON.stringify({ schema: 1, bpm: project?.bpm, harmony: project?.harmony || {}, lanes: project?.lanes || [] });
}

export function restoreHarmonyState(serialized, fallback = {}) {
  const parsed = typeof serialized === 'string' ? JSON.parse(serialized) : serialized;
  if (!parsed || typeof parsed !== 'object') throw new TypeError('Invalid harmony state');
  return {
    ...fallback,
    ...parsed,
    lanes: Array.isArray(parsed.lanes) ? parsed.lanes : (fallback.lanes || []),
    harmony: { ...(fallback.harmony || {}), ...(parsed.harmony || {}) }
  };
}
