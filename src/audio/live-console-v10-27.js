/* SAEID PRO STUDIO · V10.27 Live Mix Console */
(()=>{
 const style=document.createElement("style");
 style.textContent=`
 #saeid-live-console{margin:0 0 16px;padding:14px;border:1px solid #3b536d;border-radius:18px;background:radial-gradient(ellipse at 85% 0%,#26395b88,transparent 42%),linear-gradient(145deg,#111d2d,#080e18);box-shadow:0 18px 48px #0006}
 #saeid-live-console .live-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}
 #saeid-live-console .live-title{font-size:15px;font-weight:900;letter-spacing:.04em}
 #saeid-live-console .live-sub{font-size:11px;color:#9eafc5}
 #saeid-live-console .live-transport{display:flex;gap:6px;flex-wrap:wrap}
 #saeid-live-console .live-transport span{padding:5px 9px;border:1px solid #354b66;border-radius:8px;background:#0b1421;color:#c5d6e9;font-size:10px}
 #saeid-live-console .live-bank{display:flex;gap:10px;overflow-x:auto;padding:5px 2px 12px;scroll-snap-type:x proximity}
 #saeid-live-console .live-channel{flex:0 0 126px;min-height:265px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:11px 9px;border:1px solid #35465e;border-radius:14px;background:linear-gradient(160deg,#1a2a40,#0a111c);scroll-snap-align:start;box-shadow:inset 0 1px #ffffff10}
 #saeid-live-console .live-channel.master{border-color:#4bcfc4;box-shadow:0 0 18px #3ad9ce1c,inset 0 1px #ffffff15}
 #saeid-live-console .live-name{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font-weight:800;font-size:11px;color:#eef6ff}
 #saeid-live-console .live-meter{height:8px;width:100%;border-radius:8px;background:linear-gradient(90deg,#153a40,#b7d76b 72%,#ffb45c);opacity:.85}
 #saeid-live-console .live-fader-wrap{height:125px;display:flex;align-items:center;justify-content:center;gap:7px}
 #saeid-live-console input.live-fader{width:112px;transform:rotate(-90deg);accent-color:#4be0d1}
 #saeid-live-console .live-value{font-variant-numeric:tabular-nums;color:#c8d8e9;font-size:11px}
 #saeid-live-console .live-pan{width:90px;accent-color:#a68aff}
 #saeid-live-console .live-buttons{display:flex;gap:5px}
 #saeid-live-console button{padding:5px 8px;font-size:10px;border-radius:7px}
 #saeid-live-console button.live-on{background:#145b59;border-color:#4be0d1;color:#fff}
 #saeid-live-console .live-empty{padding:24px;color:#9eafc5;text-align:center;font-size:12px}
 @media(max-width:600px){#saeid-live-console{padding:11px}#saeid-live-console .live-channel{flex-basis:112px;min-height:250px}#saeid-live-console .live-fader-wrap{height:116px}}
 `;
 document.head.append(style);
 const mixer=document.querySelector("#mixer");
 if(!mixer||document.querySelector("#saeid-live-console"))return;
 const root=document.createElement("section");root.id="saeid-live-console";
 root.innerHTML='<div class="live-head"><div><div class="live-title">SAEID · LIVE MIXING DESK</div><div class="live-sub">میکسر زندهٔ چندکاناله · هر ترک صوتی یک کانال مستقل · بدون سقف نمایشی کانال</div></div><div class="live-transport"><span>LIVE CHANNEL STRIPS</span><span id="live-count">۰ کانال</span><span>MASTER / MUTE / SOLO / PAN</span></div></div><div class="live-bank" id="live-bank"></div>';
 mixer.parentNode.insertBefore(root,mixer);
 const bank=root.querySelector("#live-bank"),count=root.querySelector("#live-count");
 const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
 function render(){
  const rows=[...document.querySelectorAll("#tracklist .timeline-track")];
  bank.innerHTML="";
  if(!rows.length){bank.innerHTML='<div class="live-empty">برای ساخت کانال، از «افزودن ترک صوتی» یا «ورود فایل صوتی» استفاده کن. هر ترک جدید در این میکسر کانال مستقل می‌گیرد.</div>';count.textContent="۰ کانال";return}
  count.textContent=fa(rows.length)+" کانال صوتی";
  rows.forEach((row,index)=>{
   const name=row.querySelector(".track-title")?.value||("Audio "+(index+1));
   const controls=row.querySelectorAll(".mini-control input");
   const buttons=row.querySelectorAll(".tracktools button, .track-controls .controls button");
   const mute=[...buttons].find(b=>b.textContent.trim()==="M"||b.textContent.trim()==="MUTE");
   const solo=[...buttons].find(b=>b.textContent.trim()==="S"||b.textContent.trim()==="SOLO");
   const gain=controls[0],pan=controls[1];
   const card=document.createElement("div");card.className="live-channel";
   card.innerHTML='<div class="live-name" title=""></div><div class="live-meter"></div><div class="live-fader-wrap"><input class="live-fader" type="range" min="0" max="150" step="1" aria-label="میزان صدا"></div><div class="live-value"></div><div style="font-size:10px;color:#91a0b4">PAN</div><input class="live-pan" type="range" min="-100" max="100" step="1" aria-label="جایگاه استریو"><div class="live-buttons"><button type="button" class="live-m">M</button><button type="button" class="live-s">S</button></div>';
   card.querySelector(".live-name").textContent=name;card.querySelector(".live-name").title=name;
   const f=card.querySelector(".live-fader"),p=card.querySelector(".live-pan"),v=card.querySelector(".live-value"),mb=card.querySelector(".live-m"),sb=card.querySelector(".live-s");
   f.value=gain?.value??100;p.value=pan?.value??0;v.textContent=fa(f.value)+"%";
   f.addEventListener("input",()=>{if(gain){gain.value=f.value;gain.dispatchEvent(new Event("input",{bubbles:true}))}v.textContent=fa(f.value)+"%"});
   p.addEventListener("input",()=>{if(pan){pan.value=p.value;pan.dispatchEvent(new Event("input",{bubbles:true}))}});
   if(mute){mb.classList.toggle("live-on",mute.classList.contains("active"));mb.onclick=()=>{mute.click();mb.classList.toggle("live-on",mute.classList.contains("active"))}}else mb.disabled=true;
   if(solo){sb.classList.toggle("live-on",solo.classList.contains("active"));sb.onclick=()=>{solo.click();sb.classList.toggle("live-on",solo.classList.contains("active"))}}else sb.disabled=true;
   bank.append(card);
  });
 }
 const observer=new MutationObserver(()=>render());
 observer.observe(document.querySelector("#tracklist"),{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
 document.addEventListener("input",e=>{if(e.target.closest("#tracklist")){const card=[...bank.children].find((_,i)=>i===[...document.querySelectorAll("#tracklist .timeline-track")].indexOf(e.target.closest(".timeline-track")));if(card){const g=e.target.closest(".mini-control")?.querySelector("input");if(g&&e.target===g){card.querySelector(".live-fader").value=g.value;card.querySelector(".live-value").textContent=fa(g.value)+"%"}}}});
 render();
})();