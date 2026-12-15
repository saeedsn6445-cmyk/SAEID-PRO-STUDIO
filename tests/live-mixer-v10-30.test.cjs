const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const mixer = fs.readFileSync('src/audio/live-console-v10-27.js', 'utf8');
assert.match(html, /makeLiveTrackChain/);
assert.match(html, /createBiquadFilter/);
assert.match(html, /createDynamicsCompressor/);
assert.match(html, /SaeidLiveAudioBridge/);
assert.match(html, /getTrackLevel/);
assert.match(mixer, /CHANNEL INSERTS/);
assert.match(mixer, /DRUM BUS/);
assert.match(mixer, /REVERB SEND/);
assert.match(mixer, /DELAY SEND/);
assert.match(mixer, /CHANNEL ROUTING MATRIX/);
assert.match(mixer, /HIGH-PASS · LOW CUT/);
assert.match(mixer, /LOW-MID · 250 Hz/);
assert.match(mixer, /PRESENCE · 4.2 kHz/);
assert.match(mixer, /COMP THRESHOLD/);
assert.match(mixer, /COMP RATIO/);
assert.ok(mixer.includes('SATURATION / DRIVE'));
assert.match(html, /createWaveShaper/);
assert.match(mixer, /saeid-live-console-fx-v1032/);
console.log('PASS V10.30 live mixer strips, per-channel EQ/compression, FX sends, bus routing and live metering');

assert.match(mixer, /LIVE MIXING CONSOLE/);
assert.match(mixer, /linear-gradient\(145deg,#191a1b/);
assert.match(mixer, /#e0ad4e/);
assert.match(mixer, /bar.style.height/);
console.log('PASS V10.32 graphite-and-amber hardware console presentation');

// V10.35: pre-EQ input trim and true per-channel peak/RMS metering are wired to the audio graph.
assert.match(html, /trimGain\.gain\.value=Math\.pow\(10/);
assert.match(html, /trimGain\.connect\(gain\)/);
assert.match(html, /set\(chain\.trimGain,"gain"/);
assert.match(html, /getTrackMeter\(name\)/);
assert.match(mixer, /INPUT TRIM · PRE EQ/);
assert.match(mixer, /getTrackMeter/);
console.log("PASS V10.35 per-channel pre-EQ trim and peak/RMS meters");

// V10.36: channel faders are calibrated in dB and master limiter controls reach the audio graph.
assert.match(mixer, /min="-60" max="3\.5"/);
assert.match(mixer, /Math\.pow\(10,Number\(f\.value\)\/20\)/);
assert.match(mixer, /آستانه لیمیتر/);
assert.match(mixer, /setMasterDynamics/);
assert.match(html, /masterLimiter\.threshold\.setTargetAtTime/);
assert.match(html, /getMasterDynamics\(\)/);
console.log("PASS V10.36 dB-calibrated faders and master limiter control");

assert.match(html, /masterGain\.connect\(masterLimiter\)/);
assert.doesNotMatch(html, /masterGain\.connect\(limiter\)/);
console.log("PASS V10.36 master limiter graph connection");

// V10.37: phase polarity switch is connected to the channel audio path and gain-reduction metering reads compressor reduction.
assert.match(mixer, /phaseInvert:false/);
assert.match(html, /phaseInvert\?\-1:1/);
assert.match(html, /polarity\.connect\(analyser\)/);
assert.match(html, /set\(chain\.polarity,"gain",fx\.phaseInvert\?\-1:1\)/);
assert.match(mixer, /lc-gr/);
assert.match(html, /reduction:x\.compressor\?\.reduction/);
assert.match(mixer, /gr\.textContent="GR "\+Math\.abs/);
console.log("PASS V10.37 phase polarity and compressor gain-reduction metering");
