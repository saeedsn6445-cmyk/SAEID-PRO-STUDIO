const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('index.html', 'utf8');
assert.match(source, /revision:12,mixerLevels/);
assert.match(source, /tracks:tracks\.filter\(t=>t\.buffer\)/);
assert.match(source, /bufferToWavBase64\(t\.buffer\)/);
assert.match(source, /automation,loopBars/);
assert.match(source, /const nextMixer=\{\.\.\.mixerLevels\}/);
assert.match(source, /mixerLevels=nextMixer/);
assert.match(source, /schemaVersion:6/);
assert.match(source, /laneSettings,patternSlots,activePatternSlot,loopSlots(?:,laneSampleMedia)?,harmonyBassMap,harmonyState/);
assert.match(source, /laneSettings=nextLaneSettings/);
assert.match(source, /patternSlots=nextPatternSlots/);
assert.match(source, /loopSlots=nextLoopSlots/);
assert.match(source, /normalizeLoopSlots\(d\.loopSlots\)/);
assert.match(source, /normalizePatternSlots\(d\.patternSlots\)/);
assert.match(source, /harmonyBassMap=nextHarmonyBassMap/);
console.log('PASS portable project audio, mixer, automation, and quick-recovery persistence');

assert.match(source, /sampleRecordingId:typeof item\.sampleRecordingId==="string"/);
assert.match(source, /sampleName:typeof item\.sampleName==="string"/);
assert.match(source, /laneSettings,patternSlots,activePatternSlot,loopSlots(?:,laneSampleMedia)?,harmonyBassMap,harmonyState/);

assert.match(source, /sampleTune:projectNumber\(item\.sampleTune,0,-24,24\)/);
assert.match(source, /sampleReverse:!!item\.sampleReverse/);

assert.match(source, /laneSampleMedia/);
assert.ok(source.includes("vocalFx:window.SaeidVocalProcessingEngine.normalize(t.vocalFx)"));
assert.ok(source.includes("connectTrackVocalFx(offline,src,g,tr)"));
assert.ok(source.includes("connectTrackVocalFx(c,src,gain,tr)"));
assert.match(source, /sampleMediaMap/);
assert.match(source, /remapSampleSettings/);
