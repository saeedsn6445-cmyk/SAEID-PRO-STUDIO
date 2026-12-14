import { harmonizeLanes, applyHarmonyPreview } from "./multilane-harmony-engine-v10-14.js";

const KEY_ROOTS = Object.freeze({ C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 });

export function createStudioHarmonyProject(snapshot, options = {}) {
  const root = Number.isInteger(options.root) ? ((options.root % 12) + 12) % 12 : (KEY_ROOTS[snapshot?.key] ?? 0);
  const scale = options.scale || "minor";
  const pattern = Array.isArray(snapshot?.pattern) ? snapshot.pattern : [];
  const notesGrid = Array.isArray(snapshot?.notes) ? snapshot.notes : [];
  const melodyNotes = [];
  for (let row = 0; row < notesGrid.length; row++) {
    for (let step = 0; step < (notesGrid[row] || []).length; step++) {
      if (notesGrid[row][step]) melodyNotes.push({ pitch: 60 + (7 - row) * 2, start: step, duration: 1, velocity: 88, row, step });
    }
  }
  const base = Number.isFinite(snapshot?.rootMidi) ? snapshot.rootMidi : 36;
  const bassNotes = (pattern[3] || []).flatMap((active, step) => active ? [{
    pitch: base + (step % 8 === 6 ? 7 : 0),
    start: step,
    duration: 1,
    velocity: 100,
    step
  }] : []);
  return {
    bpm: Number.isFinite(snapshot?.bpm) ? snapshot.bpm : 150,
    harmony: { mode: options.mode || "semi", masterLaneId: "melody", root, scale },
    lanes: [
      { id: "melody", role: "melody", notes: melodyNotes },
      { id: "bass", role: "bass", minPitch: 24, maxPitch: 60, notes: bassNotes }
    ]
  };
}

export function runStudioHarmonyPass(snapshot, options = {}) {
  const project = createStudioHarmonyProject(snapshot, options);
  const result = harmonizeLanes(project, { mode: options.mode || "semi", root: project.harmony.root, scale: project.harmony.scale });
  const applied = result.applied ? result.project : applyHarmonyPreview(result.project, result.preview);
  const bass = applied.lanes.find(lane => lane.id === "bass");
  const bassMap = Object.fromEntries((bass?.notes || []).map(note => [note.step, note.pitch]));
  return {
    bassMap,
    preview: result.preview,
    project: applied,
    context: result.context,
    applied: result.applied,
    changeCount: result.preview.length
  };
}

export { KEY_ROOTS };
