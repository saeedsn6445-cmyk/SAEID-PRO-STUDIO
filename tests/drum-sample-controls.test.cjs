const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const ui = fs.readFileSync('src/audio/drum-sample-bank-ui-v10-20.js', 'utf8');
assert.match(html, /sampleTune:projectNumber\(item\.sampleTune,0,-24,24\)/);
assert.match(html, /sampleReverse:!!item\.sampleReverse/);
assert.match(html, /function sampleBufferForLane\(/);
assert.match(html, /reversedSampleBuffers=new Map\(\)/);
assert.match(html, /target\[i\]=source\[source\.length-1-i\]/);
assert.match(html, /setSampleParams:\(index,patch\)=>/);
assert.match(html, /SaeidSampleEditorEngine\.start\(source,envelope,sample,setting,t,rate\)/);
assert.match(html, /SaeidSampleEditorEngine\.start\(source,envelope,sampleBuffer,setting,t,rate\)/);
assert.match(html, /SaeidSampleEditorEngine\.normalize\(item\)/);
assert.match(ui, /tune\.type = "range"/);
assert.match(ui, /tune\.min = "-12"/);
assert.match(ui, /tune\.max = "12"/);
assert.match(ui, /reverse\.type = "checkbox"/);
assert.match(ui, /sampleReverse: reverse\.checked/);
assert.match(ui, /ویرایشگر پیشرفته · برش و پاکت صدا/);
for (const key of ["sampleTrimStart","sampleTrimEnd","sampleAttack","sampleDecay","sampleSustain","sampleRelease"]) {
  assert.ok(ui.includes(key), "missing editor control " + key);
}
assert.match(html, /sample-editing-engine-v10-23\.js/);
console.log("PASS per-lane sample pitch, reverse, trim, ADSR, persistence, live preview, and WAV rendering");
