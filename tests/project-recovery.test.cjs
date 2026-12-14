const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync('index.html', 'utf8');
assert.match(source, /schemaVersion:4/);
assert.match(source, /tracks:tracks\.map\(t=>\(\{name:t\.name/);
assert.match(source, /if\(Array\.isArray\(d\.tracks\)\)tracks=d\.tracks\.map/);
assert.match(source, /trimEnd=Math\.max\(tr\.trimStart,Math\.min\(tr\.duration,Number\(e\.target\.value\)\|\|0\)\);renderTracks\(\);saveQuickState\(\)/);
assert.match(source, /!window\.Capacitor/);
console.log('PASS project recovery metadata, trim persistence, and native service-worker guard');
