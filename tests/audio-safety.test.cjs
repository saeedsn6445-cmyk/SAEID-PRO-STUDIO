const assert = require('node:assert/strict');
const fs = require('node:fs');
const s = fs.readFileSync('index.html', 'utf8');
assert.match(s, /function applyClipFade\(gainNode,startTime,duration,level=1\)/);
assert.match(s, /applyClipFade\(gain,c\.currentTime,duration,tr\.gain\?\?1\)/);
assert.match(s, /applyClipFade\(gain,t0\+delay,remaining,tr\.gain\?\?1\)/);
assert.match(s, /masterLimiter\.threshold\.value=-1/);
assert.match(s, /masterLimiter\.connect\(offline\.destination\)/);
console.log('PASS clip edge fades and offline master peak control');
