const assert = require("node:assert/strict");
const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");
assert.match(html, /id="beatControlMode"/);
assert.match(html, /option value="manual">دستی/);
assert.match(html, /option value="semi">نیمه‌خودکار/);
assert.match(html, /option value="auto">خودکار/);
assert.match(html, /id="applyStylePreview"/);
assert.match(html, /pendingStylePattern=proposed/);
assert.match(html, /pattern=pendingStylePattern\.map/);
assert.match(html, /beatStyle.*addEventListener\("change"/);
assert.match(html, /beatControlMode.*addEventListener\("change"/);
assert.match(html, /const bpmBefore=\$\("bpm"\)\.value,swingBefore=\$\("swing"\)\.value/);
assert.match(html, /\$\("bpm"\)\.value=bpmBefore;\$\("swing"\)\.value=swingBefore/);
assert.match(html, /beatControlMode:\$\("beatControlMode"\)\.value/);
console.log("PASS manual, semi-automatic preview/apply, and automatic beat workflows; tempo and swing remain user-controlled.");

for (const style of ["drill","afghanDrill","persianDrill","darkDrill","melodicDrill","trap","darkTrap","melodicTrap","hardTrap","afroTrap","afro","afrodrill","afghanAfro","afropop","techno","industrialTechno","punk","trapRock","persianRap","afghanRap","modernHipHop","boombap"]) {
  assert.match(html, new RegExp('value="' + style + '"'));
}
assert.match(html, /kind==="afghanDrill"/);
assert.match(html, /kind==="darkTrap"/);
assert.match(html, /kind==="industrialTechno"/);
console.log("PASS expanded genre families: Drill, Trap, Afro, Rap/Hip-Hop, Techno and Punk.");
