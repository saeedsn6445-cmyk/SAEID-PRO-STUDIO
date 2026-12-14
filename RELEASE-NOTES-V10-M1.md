# Release notes — SAEID PRO STUDIO V10 / Milestone 1

## Changes
1. Expanded piano-roll storage and display to 256 sixteenth-note steps.
2. Aligned automation point editing with the selected loop length (1–16 bars).
3. Expanded built-in one-bar presets over the full 16-bar pattern buffer.
4. Migrated quick-save writes to the V10 key while retaining V6 quick-save read compatibility.
5. Upgraded project export metadata to version 10 and expanded legacy note rows during import.
6. Tracked preview audio sources for Stop cleanup.
7. Versioned the service-worker cache as V10 and cached the transport engine for offline use.

## Test evidence
- `node --check` passed for inline application JavaScript, `audio-engine-v10.js`, and `sw.js`.
- Transport clock smoke tests passed for 16, 64, 128, and 256 steps.
- Static integration assertions passed.
- Interactive browser validation remains pending; the local browser test was blocked by the execution environment.

## Known remaining work
- Timeline clips need a formal arrangement/loop playback policy and reliable stop/pause behavior.
- Real-time mixer routing and offline WAV rendering need parity checks.
- Automation needs validation across all supported destinations and tracks.
- MIDI export needs musical round-trip tests in external DAWs.
- Microphone recording, save/load round-trip, service-worker update behavior, and mobile layouts need device testing.
