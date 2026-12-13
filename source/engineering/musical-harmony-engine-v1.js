(function (root) {
  "use strict";

  const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    naturalMinor: [0, 2, 3, 5, 7, 8, 10],
    harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
    melodicMinor: [0, 2, 3, 5, 7, 9, 11],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    phrygian: [0, 1, 3, 5, 7, 8, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
    pentatonicMajor: [0, 2, 4, 7, 9],
    pentatonicMinor: [0, 3, 5, 7, 10]
  };

  function mod(n, m) { return ((n % m) + m) % m; }
  function assertNote(note) {
    if (!Number.isInteger(note) || note < 0 || note > 127) {
      throw new RangeError("MIDI note must be an integer from 0 to 127");
    }
  }
  function getScale(rootNote, scaleName) {
    if (!Number.isInteger(rootNote) || rootNote < 0 || rootNote > 11) {
      throw new RangeError("Root note must be a pitch class from 0 to 11");
    }
    const intervals = SCALES[scaleName];
    if (!intervals) throw new RangeError("Unsupported scale: " + scaleName);
    return intervals.map(function (step) { return mod(rootNote + step, 12); });
  }
  function nearestScaleNote(note, pitchClasses, direction) {
    assertNote(note);
    if (!Array.isArray(pitchClasses) || pitchClasses.length === 0) {
      throw new TypeError("A non-empty pitch-class array is required");
    }
    const allowed = new Set(pitchClasses);
    if (direction === "up") {
      for (let n = note; n <= 127; n += 1) if (allowed.has(n % 12)) return n;
      return note;
    }
    if (direction === "down") {
      for (let n = note; n >= 0; n -= 1) if (allowed.has(n % 12)) return n;
      return note;
    }
    let best = note;
    let distance = Infinity;
    for (let n = Math.max(0, note - 11); n <= Math.min(127, note + 11); n += 1) {
      if (!allowed.has(n % 12)) continue;
      const d = Math.abs(n - note);
      if (d < distance || (d === distance && n < best)) {
        best = n;
        distance = d;
      }
    }
    return best;
  }
  function transposeIntoScale(note, semitones, pitchClasses, policy) {
    assertNote(note);
    if (!Number.isInteger(semitones)) throw new TypeError("Semitone offset must be an integer");
    const target = Math.max(0, Math.min(127, note + semitones));
    if (pitchClasses.includes(target % 12)) return target;
    return nearestScaleNote(target, pitchClasses, policy || "nearest");
  }
  function harmonize(notes, options) {
    const opts = options || {};
    const root = opts.root;
    const scale = opts.scale || "major";
    const interval = opts.interval == null ? 3 : opts.interval;
    const direction = opts.direction || "up";
    const quantize = opts.quantize !== false;
    if (!Number.isInteger(interval) || interval < 1 || interval > 24) {
      throw new RangeError("Harmony interval must be between 1 and 24 semitones");
    }
    const pitchClasses = getScale(root, scale);
    if (!Array.isArray(notes)) throw new TypeError("Notes must be an array");
    return notes.map(function (note) {
      assertNote(note);
      const target = direction === "down" ? note - interval : note + interval;
      const bounded = Math.max(0, Math.min(127, target));
      return quantize ? nearestScaleNote(bounded, pitchClasses, direction === "down" ? "down" : "up") : bounded;
    });
  }
  function alignPatterns(patterns, options) {
    const opts = options || {};
    const pitchClasses = getScale(opts.root, opts.scale || "major");
    if (!Array.isArray(patterns)) throw new TypeError("Patterns must be an array");
    return patterns.map(function (pattern) {
      if (!pattern || !Array.isArray(pattern.notes)) {
        throw new TypeError("Each pattern must contain a notes array");
      }
      return Object.assign({}, pattern, {
        notes: pattern.notes.map(function (note) {
          assertNote(note);
          return nearestScaleNote(note, pitchClasses, "nearest");
        })
      });
    });
  }

  const api = Object.freeze({
    version: "1.0.0",
    noteNames: NOTE_NAMES.slice(),
    scales: Object.keys(SCALES),
    getScale: getScale,
    nearestScaleNote: nearestScaleNote,
    transposeIntoScale: transposeIntoScale,
    harmonize: harmonize,
    alignPatterns: alignPatterns
  });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SaeidHarmonyEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
