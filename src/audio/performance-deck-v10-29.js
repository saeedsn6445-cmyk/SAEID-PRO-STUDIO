/* SAEID PRO STUDIO V10.29 — expandable performance deck
   Dynamic velocity pads, multi-octave touch keyboard, and expandable audio-lane overview. */
(()=>{
"use strict";
const $=id=>document.getElementById(id);
const STORE="saeid-performance-deck-v1029";
const defaults=["KICK 01","SNARE","CLAP","CLOSED HAT","OPEN HAT","RIM","LOW TOM","HIGH TOM","PERC 01","PERC 02","SHAKER","CRASH","SUB HIT","FX IMPACT","VOCAL CHOP","CUSTOM"];
let banks=[],activeBank=0,baseMidi=48,held=new Set();
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
function load(){try{const d=JSON.parse(localStorage.getItem(STORE)||"null");if(d&&Array.isArray(d.banks)&&d.banks.length){banks=d.banks.map((b,i)=>({name:String(b.name||("BANK "+(i+1))),pads:Array.isArray(b.pads)?b.pads.map(p=>({name:String(p.name||"PAD"),note:Math.max(0,Math.min(127,Number(p.note)||36)),color:Number(p.color)||i%8})):[]}));activeBank=Math.max(0,Math.min(banks.length-1,Number(d.activeBank)||0));}else banks=[{name:"BANK A",pads:defaults.map((name,i)=>({name,note:36+i,color:i%8}))}]}catch(_){banks=[{name:"BANK A",pads:defaults.map((name,i)=>({name,note:36+i,color:i%8}))}]}}
function save(){try{localStorage.setItem(STORE,JSON.stringify({banks,activeBank}))}catch(_){}}
function trigger(note,velocity=.86){const api=window.SaeidInstrumentLab;if(!api?.noteOn)return;try{api.noteOn(note,velocity)}catch(e){const status=$("instStatus");if(status)status.textContent=e.message||"موتور ساز آماده نیست"}}
function release(note){try{window.SaeidInstrumentLab?.noteOff(note)}catch(_){}}
function mount(){
 const panel=$("instruments");if(!panel||$("saeid-performance-deck"))return;
 const lab=panel.querySelector(".instrument-lab");if(!lab)return;
 const style=document.createElement("style");style.textContent=`
 #saeid-performance-deck{direction:rtl;margin:0 0 16px;padding:14px;border:1px solid #46536b;border-radius:18px;background:radial-gradient(ellipse at 12% 0%,#31415a55,transparent 36%),radial-gradient(ellipse at 88% 100%,#1d6b6b22,transparent 38%),linear-gradient(145deg,#151e2c,#080d15);box-shadow:0 18px 48px #0007,inset 0 1px #ffffff12;color:#f2f6fc}
 #saeid-performance-deck .sp-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
 #saeid-performance-deck .sp-brand{font-weight:950;letter-spacing:.11em;font-size:13px}
 #saeid-performance-deck .sp-sub{font-size:10px;color:#99abc1;margin-top:3px}
 #saeid-performance-deck .sp-live{display:flex;gap:7px;flex-wrap:wrap}
 #saeid-performance-deck .sp-chip{border:1px solid #3a526a;background:#0a131f;border-radius:8px;padding:6px 9px;color:#b9c9dc;font-size:10px}
 #saeid-performance-deck .sp-chip strong{color:#5be6d6;margin-right:5px}
 #saeid-performance-deck .sp-section{margin-top:12px;padding:12px;border:1px solid #2e4057;border-radius:14px;background:linear-gradient(150deg,#111b29,#0a111b)}
 #saeid-performance-deck .sp-section-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
 #saeid-performance-deck .sp-section-head b{font-size:12px;letter-spacing:.06em}
 #saeid-performance-deck .sp-actions{display:flex;gap:6px;flex-wrap:wrap}
 #saeid-performance-deck button{font:inherit;cursor:pointer}
 #saeid-performance-deck .sp-btn{border:1px solid #3a4d66;border-radius:8px;padding:7px 10px;background:linear-gradient(145deg,#243248,#121c2a);color:#eaf3ff;font-size:10px}
 #saeid-performance-deck .sp-btn.primary{border-color:#3acfc3;background:linear-gradient(120deg,#0b6869,#214d7d);box-shadow:0 5px 16px #12a9a044}
 #saeid-performance-deck .sp-bank-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 9px}
 #saeid-performance-deck .sp-bank-tab{flex:0 0 auto;min-width:52px;padding:7px 11px;border:1px solid #34465c;border-radius:8px;background:#0a111b;color:#9eafc4;font-size:10px}
 #saeid-performance-deck .sp-bank-tab.active{color:#fff;border-color:#4be0d1;background:linear-gradient(140deg,#14565b,#25375b);box-shadow:0 0 14px #4be0d122}
 #saeid-performance-deck .sp-pad-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
 #saeid-performance-deck .sp-pad{position:relative;min-width:0;min-height:76px;border:1px solid #40516a;border-radius:11px;overflow:hidden;padding:9px 7px;background:linear-gradient(145deg,#25334a,#111a28);color:#eaf3ff;text-align:right;box-shadow:inset 0 1px #ffffff12,0 5px 12px #0004;touch-action:none;user-select:none}
 #saeid-performance-deck .sp-pad:before{content:"";position:absolute;inset:0 auto 0 0;width:4px;background:var(--pad-color,#42d8cc);box-shadow:0 0 13px var(--pad-color,#42d8cc)}
 #saeid-performance-deck .sp-pad:after{content:"";position:absolute;inset:auto 0 0;height:3px;background:linear-gradient(90deg,transparent,var(--pad-color,#42d8cc),transparent);opacity:.55}
 #saeid-performance-deck .sp-pad .sp-pad-no{display:block;color:#9cacc1;font-size:9px;letter-spacing:.12em}
 #saeid-performance-deck .sp-pad strong{display:block;margin-top:7px;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #saeid-performance-deck .sp-pad small{display:block;margin-top:3px;color:#9eafc4;font-size:9px}
 #saeid-performance-deck .sp-pad.held{transform:translateY(2px);border-color:var(--pad-color);background:linear-gradient(145deg,#304b60,#142333);box-shadow:0 0 22px color-mix(in srgb,var(--pad-color) 35%,transparent),inset 0 0 0 1px var(--pad-color)}
 #saeid-performance-deck .sp-pad[data-color="1"]{--pad-color:#ffb45c}#saeid-performance-deck .sp-pad[data-color="2"]{--pad-color:#9c83ff}#saeid-performance-deck .sp-pad[data-color="3"]{--pad-color:#58aaff}#saeid-performance-deck .sp-pad[data-color="4"]{--pad-color:#ff6e8d}#saeid-performance-deck .sp-pad[data-color="5"]{--pad-color:#d6e36b}#saeid-performance-deck .sp-pad[data-color="6"]{--pad-color:#ff8c53}#saeid-performance-deck .sp-pad[data-color="7"]{--pad-color:#6ed4ff}
 #saeid-performance-deck .sp-key-wrap{overflow-x:auto;padding:12px 4px 8px;border:1px solid #34465c;border-radius:12px;background:linear-gradient(180deg,#0a111b,#080d14);scrollbar-color:#425875 #0a111b}
 #saeid-performance-deck .sp-keys{position:relative;display:flex;width:max-content;height:160px;padding:0 3px;touch-action:pan-x;user-select:none}
 #saeid-performance-deck .sp-white{position:relative;flex:0 0 37px;height:156px;border:1px solid #8997aa;border-top:0;border-radius:0 0 6px 6px;background:linear-gradient(90deg,#dce3ed,#fff 35%,#d4dce7);color:#182332;display:flex;align-items:flex-end;justify-content:center;padding:0 0 8px;font-size:9px;box-shadow:inset 0 -7px 8px #8a9ab022}
 #saeid-performance-deck .sp-white.held{background:linear-gradient(#8cf5e8,#2bbcaf);box-shadow:0 0 16px #48e1d455}
 #saeid-performance-deck .sp-black{position:absolute;z-index:2;top:0;width:23px;height:98px;border:1px solid #02060b;border-radius:0 0 5px 5px;background:linear-gradient(90deg,#111a27,#354257 48%,#080d15);box-shadow:0 5px 8px #0009;color:#dbe7f6;font-size:8px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:7px}
 #saeid-performance-deck .sp-black.held{background:linear-gradient(#9b83ff,#4a39a4);box-shadow:0 0 15px #9b83ff88}
 #saeid-performance-deck .sp-lane-list{display:flex;gap:7px;overflow-x:auto;padding:2px 0 5px}
 #saeid-performance-deck .sp-lane{flex:0 0 142px;min-width:0;padding:9px;border:1px solid #354860;border-radius:10px;background:linear-gradient(145deg,#1b2a3e,#0c1420)}
 #saeid-performance-deck .sp-lane b{display:block;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #saeid-performance-deck .sp-lane small{display:block;margin-top:4px;color:#8fa3bb;font-size:9px}
 #saeid-performance-deck .sp-lane i{display:block;height:4px;margin-top:8px;border-radius:5px;background:linear-gradient(90deg,#40d9cb,#7b83ef);opacity:.8}
 #saeid-performance-deck .sp-empty{color:#9eafc4;font-size:11px;padding:14px}
 #saeid-performance-deck .sp-foot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:8px;color:#8497ad;font-size:9px}
 #instruments #instKeyboard{display:none!important}
 @media(max-width:600px){#saeid-performance-deck{padding:10px;border-radius:14px}#saeid-performance-deck .sp-pad{min-height:68px;padding:7px 6px}#saeid-performance-deck .sp-pad strong{font-size:10px}#saeid-performance-deck .sp-white{flex-basis:32px;height:145px}#saeid-performance-deck .sp-keys{height:149px}#saeid-performance-deck .sp-black{height:91px;width:20px}}
 `;
 document.head.append(style);
 const deck=document.createElement("section");deck.id="saeid-performance-deck";
 deck.innerHTML=`
 <div class="sp-top"><div><div class="sp-brand">SAEID · PERFORMANCE MATRIX</div><div class="sp-sub">پنل اجرای زنده · پدهای داینامیک · کیبورد چنداکتاوی · لاین‌های توسعه‌پذیر</div></div><div class="sp-live"><span class="sp-chip">PAD BANKS <strong id="sp-bank-count">۱</strong></span><span class="sp-chip">PADS <strong id="sp-pad-count">۱۶</strong></span><span class="sp-chip">AUDIO LANES <strong id="sp-lane-count">۰</strong></span></div></div>
 <div class="sp-section"><div class="sp-section-head"><b>۱۶-PAD PERFORMANCE GRID</b><div class="sp-actions"><button class="sp-btn" id="sp-add-bank">+ بانک پد</button><button class="sp-btn" id="sp-add-pad">+ افزودن پد</button><button class="sp-btn" id="sp-edit-pad">ویرایش پد انتخابی</button></div></div><div class="sp-bank-tabs" id="sp-bank-tabs"></div><div class="sp-pad-grid" id="sp-pad-grid"></div><div class="sp-foot"><span>لمس و نگه‌داشتن = اجرای نت · رهاکردن = پایان نت</span><span>تعداد پدها و بانک‌ها محدودیت عددی ثابت ندارد</span></div></div>
 <div class="sp-section"><div class="sp-section-head"><b>FULL-RANGE PERFORMANCE KEYBOARD</b><div class="sp-actions"><button class="sp-btn" id="sp-oct-down">اکتاو −</button><span class="sp-chip" id="sp-oct-label">C3 — B6</span><button class="sp-btn" id="sp-oct-up">اکتاو +</button></div></div><div class="sp-key-wrap"><div class="sp-keys" id="sp-keys"></div></div><div class="sp-foot"><span>۴ اکتاو هم‌زمان · حرکت افقی برای نواحی دیگر</span><span>چندصدایی با موتور ساز مجازی</span></div></div>
 <div class="sp-section"><div class="sp-section-head"><b>EXPANDABLE AUDIO LANES</b><div class="sp-actions"><button class="sp-btn primary" id="sp-add-lane">+ افزودن لاین صوتی</button></div></div><div class="sp-lane-list" id="sp-lane-list"></div><div class="sp-foot"><span>هر لاین جدید به تایم‌لاین و میکسر اصلی وصل می‌شود</span><span>افزایش لاین‌ها بدون سقف ثابت نرم‌افزاری</span></div></div>
 `;
 lab.insertBefore(deck,lab.querySelector(".inst-main"));
 const tabs=$("sp-bank-tabs"),grid=$("sp-pad-grid"),lanes=$("sp-lane-list");
 function renderBanks(){tabs.innerHTML="";banks.forEach((b,i)=>{const x=document.createElement("button");x.className="sp-bank-tab"+(i===activeBank?" active":"");x.textContent=b.name;x.onclick=()=>{activeBank=i;renderBanks();renderPads();save()};tabs.append(x)});$("sp-bank-count").textContent=fa(banks.length)}
 function renderPads(){const list=banks[activeBank].pads;grid.innerHTML="";list.forEach((p,i)=>{const x=document.createElement("button");x.type="button";x.className="sp-pad";x.dataset.color=String(p.color%8);x.innerHTML='<span class="sp-pad-no">PAD '+fa(i+1).padStart(2,"۰")+'</span><strong></strong><small></small>';x.querySelector("strong").textContent=p.name;x.querySelector("small").textContent="MIDI "+fa(p.note);const down=e=>{e.preventDefault();x.classList.add("held");trigger(p.note,.86);held.add(p.note);};const up=e=>{e.preventDefault();x.classList.remove("held");release(p.note);held.delete(p.note)};x.addEventListener("pointerdown",down);["pointerup","pointercancel","pointerleave"].forEach(ev=>x.addEventListener(ev,up));x.oncontextmenu=e=>{e.preventDefault();editPad(i)};x.onclick=()=>{selectedPad=i};grid.append(x)});$("sp-pad-count").textContent=fa(list.length);selectedPad=Math.min(selectedPad,list.length-1)}
 let selectedPad=0;
 function editPad(i){const p=banks[activeBank].pads[i];if(!p)return;const name=prompt("نام پد:",p.name);if(name===null)return;const note=prompt("شماره نت MIDI (۰ تا ۱۲۷):",String(p.note));if(note===null)return;p.name=name.trim()||p.name;p.note=Math.max(0,Math.min(127,Number(note)||0));selectedPad=i;renderPads();save()}
 $("sp-add-bank").onclick=()=>{banks.push({name:"BANK "+String.fromCharCode(65+(banks.length%26))+(banks.length>=26?Math.floor(banks.length/26):""),pads:defaults.map((n,i)=>({name:n,note:36+i,color:i%8}))});activeBank=banks.length-1;renderBanks();renderPads();save()};
 $("sp-add-pad").onclick=()=>{const list=banks[activeBank].pads;list.push({name:"PAD "+(list.length+1),note:(list.length?list[list.length-1].note+1:36)%128,color:list.length%8});selectedPad=list.length-1;renderPads();save()};
 $("sp-edit-pad").onclick=()=>editPad(selectedPad);
 $("sp-oct-down").onclick=()=>{baseMidi=Math.max(0,baseMidi-12);renderKeys()};
 $("sp-oct-up").onclick=()=>{baseMidi=Math.min(80,baseMidi+12);renderKeys()};
 const pcNames=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],blackPcs=new Set([1,3,6,8,10]);
 function renderKeys(){const root=$("sp-keys");root.innerHTML="";const whiteMidi=[],black=[];for(let i=0;i<48;i++){const midi=baseMidi+i,pc=midi%12;if(!blackPcs.has(pc))whiteMidi.push(midi)}
 const width=37;whiteMidi.forEach((midi,i)=>{const k=document.createElement("button");k.type="button";k.className="sp-white";k.textContent=pcNames[midi%12]+(midi%12===0?" "+(Math.floor(midi/12)-1):"");const on=e=>{e.preventDefault();k.classList.add("held");trigger(midi,.78)};const off=e=>{e.preventDefault();k.classList.remove("held");release(midi)};k.addEventListener("pointerdown",on);["pointerup","pointercancel","pointerleave"].forEach(ev=>k.addEventListener(ev,off));root.append(k)});
 let wi=0;for(let i=0;i<48;i++){const midi=baseMidi+i,pc=midi%12;if(blackPcs.has(pc)){const k=document.createElement("button");k.type="button";k.className="sp-black";k.style.left=(wi*width-12)+"px";k.textContent=pcNames[pc];const on=e=>{e.preventDefault();k.classList.add("held");trigger(midi,.82)};const off=e=>{e.preventDefault();k.classList.remove("held");release(midi)};k.addEventListener("pointerdown",on);["pointerup","pointercancel","pointerleave"].forEach(ev=>k.addEventListener(ev,off));root.append(k)}else wi++}
 $("sp-oct-label").textContent=pcNames[baseMidi%12]+(Math.floor(baseMidi/12)-1)+" — "+pcNames[(baseMidi+47)%12]+(Math.floor((baseMidi+47)/12)-1)}
 function renderLanes(){const rows=[...document.querySelectorAll("#tracklist .timeline-track")];lanes.innerHTML="";rows.forEach((row,i)=>{const title=row.querySelector(".track-title")?.value||("Audio "+(i+1));const card=document.createElement("div");card.className="sp-lane";const b=document.createElement("b");b.textContent=title;const sm=document.createElement("small");sm.textContent="CHANNEL "+fa(i+1)+" · TIMELINE";const meter=document.createElement("i");card.append(b,sm,meter);lanes.append(card)});if(!rows.length)lanes.innerHTML='<div class="sp-empty">هنوز لاین صوتی ساخته نشده است؛ برای شروع «افزودن لاین صوتی» را بزن.</div>';$("sp-lane-count").textContent=fa(rows.length)}
 $("sp-add-lane").onclick=()=>{$("addtrack")?.click();setTimeout(renderLanes,80)};
 const observer=new MutationObserver(renderLanes);const trackRoot=$("tracklist");if(trackRoot)observer.observe(trackRoot,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});document.addEventListener("input",e=>{if(e.target.closest("#tracklist .track-title"))renderLanes()});
 load();renderBanks();renderPads();renderKeys();renderLanes();
}
function boot(){if($("instruments")){mount();return}const observer=new MutationObserver(()=>{if($("instruments")){observer.disconnect();mount()}});observer.observe(document.body,{childList:true,subtree:true})}\nif(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();