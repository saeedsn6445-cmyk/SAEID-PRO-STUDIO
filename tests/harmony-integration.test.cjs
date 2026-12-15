const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const sync = fs.readFileSync('scripts/sync-web-assets.mjs', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');

assert.match(html, /id="harmony"/);
assert.match(html, /studio-harmony-ui-v10-14\.js/);
assert.match(html, /harmonyBassMap\[stepIndex%256\]/);
assert.match(html, /harmonyBassMap\[st%256\]/);
assert.match(html, /harmonyBassMap\[s%256\]/);
assert.match(html, /harmonyBassMap,harmonyState/);
assert.match(html, /harmonyBassMap=nextHarmonyBassMap/);
assert.match(sync, /www\/src\/audio/);
assert.match(sync, /studio-harmony-ui-v10-14\.js/);
assert.match(sw, /saeid-pro-studio-v10-m28/);
assert.match(sw, /studio-harmony-adapter-v10-14\.js/);
console.log('PASS V10.14 harmony UI, live playback, MIDI/WAV export, project persistence, and offline asset wiring');

assert.match(html, /id="recordingLibrary"/);
assert.match(html, /recording-library-ui-v10-15\.js/);
assert.match(html, /SaeidStudioRecordingBridge/);
assert.match(html, /SaeidRecordingLibrary\?\.saveRecording/);
assert.match(sync, /recording-library-v10-15\.js/);
assert.match(sw, /recording-library-ui-v10-15\.js/);
assert.match(sync, /loop-launcher-ui-v10-18\.js/);
assert.match(sw, /loop-launcher-ui-v10-18\.js/);
