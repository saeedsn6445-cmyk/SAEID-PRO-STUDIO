/* SAEID PRO STUDIO V10.31 · Advanced Live Mixing Desk / channel processing rack */
(()=>{
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.createElement("section");root.id="saeid-live-console";
const storeKey="saeid-live-console-fx-v1031";
const defaults=()=>({highpass:25,low:0,lowMid:0,mid:0,presence:0,high:0,lowpass:20000,threshold:-18,knee:8,ratio:3,attack:8,release:120,saturation:0,comp:0,reverb:0,delay:0,output:"audio"});
let settings={};try{settings=JSON.parse(localStorage.getItem(storeKey)||"{}")||{}}catch(_){}
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number(v)||0));
function get(name){return {...defaults(),...(settings[name]||{})}}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(settings))}catch(_){}}
window.SaeidLiveConsoleFx={get,all:()=>settings};
const style=document.createElement("style");
style.textContent=`
#mixer>.panelhead,#mixer>#mixchannels,#mixer>.grid2{display:none!important}
#saeid-live-console{direction:rtl;margin:0 0 16px;padding:14px;border:1px solid #405571;border-radius:20px;background:radial-gradient(ellipse at 82% -8%,#40577b55,transparent 42%),linear-gradient(145deg,#111b2b,#080d15);box-shadow:0 20px 55px #0008;color:#edf4ff}
#saeid-live-console *{box-sizing:border-box}
#saeid-live-console .lc-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:4px 2px 13px;border-bottom:1px solid #2a3a50}
#saeid-live-console .lc-brand{font-size:15px;font-weight:950;letter-spacing:.08em;color:#f5f8ff}
#saeid-live-console .lc-sub{font-size:10px;color:#93a8c1;margin-top:3px}
#saeid-live-console .lc-status{display:flex;gap:6px;flex-wrap:wrap}
#saeid-live-console .lc-chip{padding:5px 9px;border:1px solid #344962;border-radius:8px;background:#0b1420;color:#a9c1d9;font-size:9px}
#saeid-live-console .lc-chip b{color:#5ce2d2;margin-right:4px}
#saeid-live-console .lc-tabs{display:flex;gap:7px;overflow:auto;padding:12px 0}
#saeid-live-console .lc-tab{flex:0 0 auto;padding:8px 13px;border:1px solid #354960;border-radius:9px;background:linear-gradient(145deg,#1c2a3e,#0d1521);color:#b9c9dc;font-size:10px;font-weight:800}
#saeid-live-console .lc-tab.active{background:linear-gradient(135deg,#0d6668,#293e65);border-color:#54e2d2;color:white;box-shadow:0 0 18px #3ddac533}
#saeid-live-console .lc-view{display:none}#saeid-live-console .lc-view.active{display:block}
#saeid-live-console .lc-section{padding:12px;margin:0 0 10px;border:1px solid #2c4058;border-radius:14px;background:linear-gradient(155deg,#121e2d,#0b121d)}
#saeid-live-console .lc-section-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
#saeid-live-console .lc-section-head b{font-size:11px;letter-spacing:.05em}
#saeid-live-console .lc-actions{display:flex;gap:6px;flex-wrap:wrap}
#saeid-live-console button{font:inherit;cursor:pointer}
#saeid-live-console .lc-btn{padding:7px 10px;border:1px solid #3a506b;border-radius:8px;background:linear-gradient(145deg,#24354c,#111b2a);color:#eaf3ff;font-size:10px}
#saeid-live-console .lc-btn.primary{border-color:#3bd7c9;background:linear-gradient(120deg,#0c7775,#234d7c)}
#saeid-live-console .lc-bank{display:flex;gap:9px;overflow-x:auto;padding:3px 2px 12px;scroll-snap-type:x proximity;align-items:stretch}
#saeid-live-console .lc-strip{position:relative;flex:0 0 138px;min-height:300px;padding:10px 9px 11px;border:1px solid #3a4d66;border-radius:13px;background:linear-gradient(165deg,#1b2b40 0%,#101a29 52%,#090f18 100%);box-shadow:inset 0 1px #ffffff12,0 8px 16px #0005;display:flex;flex-direction:column;align-items:center;gap:7px;scroll-snap-align:start}
#saeid-live-console .lc-strip.master{border-color:#46d9ce;box-shadow:0 0 18px #2bd8ce22,inset 0 1px #ffffff18}
#saeid-live-console .lc-strip .lc-name{width:100%;padding:5px 4px;border:1px solid #31445b;border-radius:7px;background:#0a121e;color:#f2f7ff;text-align:center;font-size:10px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#saeid-live-console .lc-db{font-size:9px;color:#90a8c1;font-variant-numeric:tabular-nums}
#saeid-live-console .lc-meter{width:100%;height:8px;border-radius:10px;background:#09131d;border:1px solid #283c52;overflow:hidden}
#saeid-live-console .lc-meter i{display:block;width:0;height:100%;background:linear-gradient(90deg,#35d5c7,#b8df6d 75%,#ffb25d);transition:width .08s}
#saeid-live-console .lc-fader-area{height:124px;width:100%;display:flex;justify-content:center;align-items:center;position:relative}
#saeid-live-console .lc-fader{width:112px;transform:rotate(-90deg);accent-color:#54e0d1}
#saeid-live-console .lc-fader:focus-visible,#saeid-live-console input:focus-visible,#saeid-live-console select:focus-visible{outline:2px solid #65e9da;outline-offset:3px}
#saeid-live-console .lc-pan{width:100%;accent-color:#a88bff}
#saeid-live-console .lc-small{font-size:9px;color:#93a8c1}
#saeid-live-console .lc-buttons{display:flex;gap:5px}
#saeid-live-console .lc-buttons button{min-width:31px;padding:5px 7px;border:1px solid #3b5068;border-radius:7px;background:#101b2a;color:#a9bed4;font-size:9px}
#saeid-live-console .lc-buttons button.on{background:#145b59;border-color:#51e2d1;color:#fff}
#saeid-live-console .lc-fxbtn{width:100%;padding:6px;border:1px solid #3c526b;border-radius:7px;background:linear-gradient(120deg,#312957,#152b3c);color:#d8d1ff;font-size:9px}
#saeid-live-console .lc-empty{padding:25px;color:#91a7bf;text-align:center;font-size:11px}
#saeid-live-console .lc-buses{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#saeid-live-console .lc-bus{padding:10px;border:1px solid #344960;border-radius:11px;background:linear-gradient(145deg,#1a293d,#0c1420)}
#saeid-live-console .lc-bus b{display:block;font-size:10px;margin-bottom:7px}
#saeid-live-console .lc-bus input{width:100%;accent-color:#50ddcf}
#saeid-live-console .lc-value{font-size:10px;color:#a9c0d8;font-variant-numeric:tabular-nums}
#saeid-live-console .lc-fx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#saeid-live-console .lc-control{display:grid;gap:6px;padding:10px;border:1px solid #2c4057;border-radius:10px;background:#0a121e}
#saeid-live-console .lc-control label{font-size:10px;color:#adbed1;display:flex;justify-content:space-between;gap:8px}
#saeid-live-console .lc-control input{width:100%;accent-color:#9c85ff}
#saeid-live-console .lc-control select{width:100%;padding:8px;border:1px solid #3a5068;border-radius:8px;background:#111c2a;color:#eaf3ff}
#saeid-live-console .lc-preset-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#saeid-live-console .lc-preset{padding:10px 8px;border:1px solid #3b5068;border-radius:9px;background:linear-gradient(145deg,#1c2a40,#101827);color:#dce8f6;font-size:10px;text-align:center}
#saeid-live-console .lc-preset:active{border-color:#52dfd0;background:#16464c}
#saeid-live-console .lc-route-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#saeid-live-console .lc-note{font-size:10px;color:#8da2b9;line-height:1.8}
#saeid-live-console .lc-fx-target{min-width:150px;padding:8px;border:1px solid #405671;border-radius:8px;background:#0a121e;color:#eaf3ff}
@media(max-width:700px){#saeid-live-console{padding:10px}#saeid-live-console .lc-strip{flex-basis:125px;min-height:285px}#saeid-live-console .lc-buses{grid-template-columns:repeat(2,minmax(0,1fr))}#saeid-live-console .lc-fx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#saeid-live-console .lc-preset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:380px){#saeid-live-console .lc-fx-grid{grid-template-columns:1fr}}
`;
document.head.append(style);
root.innerHTML=`
 <div class="lc-head"><div><div class="lc-brand">SAEID · LIVE MIXING DESK <span style="color:#50dfd0">V10.30</span></div><div class="lc-sub">کنسول زندهٔ چندکاناله · فیدر مستقل · پردازش کانال · مسیردهی باس · افکت‌های ارسال</div></div><div class="lc-status"><span class="lc-chip">CHANNELS <b id="lc-count">۰</b></span><span class="lc-chip">BUS <b>۴</b></span><span class="lc-chip">FX ENGINE <b>ONLINE</b></span></div></div>
 <div class="lc-tabs"><button class="lc-tab active" data-view="channels">کانال‌ها</button><button class="lc-tab" data-view="fx">پکیج افکت‌ها</button><button class="lc-tab" data-view="buses">باس و مستر</button><button class="lc-tab" data-view="routing">مسیردهی</button></div>
 <div class="lc-view active" data-panel="channels"><div class="lc-section"><div class="lc-section-head"><b>LIVE CHANNEL STRIPS · فیدرهای مستقل</b><div class="lc-actions"><button class="lc-btn primary" id="lc-add">+ افزودن کانال صوتی</button><button class="lc-btn" id="lc-refresh">همگام‌سازی</button></div></div><div class="lc-bank" id="lc-bank"></div><div class="lc-note">هر ترک صوتی یک استریپ مستقل می‌گیرد؛ کنترل‌های Gain / Pan / Mute / Solo و بازکردن رک پردازش برای هر کانال جداگانه است.</div></div></div>
 <div class="lc-view" data-panel="fx"><div class="lc-section"><div class="lc-section-head"><b>CHANNEL INSERTS · EQ / DYNAMICS / SEND FX</b><select class="lc-fx-target" id="lc-target"></select></div><div id="lc-fx-controls" class="lc-fx-grid"></div></div><div class="lc-section"><div class="lc-section-head"><b>FX PACKAGE LIBRARY · پکیج‌های آماده</b></div><div class="lc-preset-grid" id="lc-presets"></div><p class="lc-note">پکیج‌ها پارامترهای واقعی EQ سه‌باند، کمپرسور، ارسال ریورب/دیلی و خروجی باس را روی کانال انتخاب‌شده اعمال می‌کنند.</p></div></div>
 <div class="lc-view" data-panel="buses"><div class="lc-section"><div class="lc-section-head"><b>BUS MASTERING · کنترل باس‌های اصلی</b><span class="lc-chip">MASTER LIMITER ACTIVE</span></div><div class="lc-buses" id="lc-buses"></div></div><div class="lc-section"><div class="lc-section-head"><b>MASTER FX RETURNS · افکت‌های خروجی</b></div><div class="lc-fx-grid" id="lc-master-fx"></div><p class="lc-note">ریورب و دیلی اصلی به مسیر خروجی میکس وصل‌اند؛ ارسال هر کانال از رک همان کانال کنترل می‌شود. لیمیتر حفاظتی مستر در موتور صوتی فعال است.</p></div></div>
 <div class="lc-view" data-panel="routing"><div class="lc-section"><div class="lc-section-head"><b>CHANNEL ROUTING MATRIX</b><select class="lc-fx-target" id="lc-route-target"></select></div><div class="lc-route-row"><label class="lc-small" for="lc-route">خروجی کانال انتخابی</label><select class="lc-fx-target" id="lc-route"><option value="audio">MAIN AUDIO BUS</option><option value="drums">DRUM BUS</option><option value="bass">BASS BUS</option></select></div><p class="lc-note">مسیر خروجی هر ترک به باس صوتی، درام یا بیس وصل می‌شود؛ سطح هر باس از پنل باس و مستر قابل کنترل است.</p></div></div>
`;
const mixer=$("#mixer");if(!mixer)return;mixer.insertBefore(root,mixer.firstChild);
const bank=$("#lc-bank"),count=$("#lc-count"),target=$("#lc-target"),routeTarget=$("#lc-route-target");
let selected="",activeView="channels";
const presets=[
 ["ووکال شفاف",{low:-2,mid:1.5,high:3,comp:48,reverb:12,delay:4,output:"audio"}],
 ["رپ / تراپ",{low:-3,mid:3.5,high:4,comp:72,reverb:8,delay:12,output:"audio"}],
 ["دابل و ادلیب",{low:-1,mid:2,high:5,comp:42,reverb:28,delay:36,output:"audio"}],
 ["درام پانچ",{low:2,mid:0,high:2,comp:64,reverb:0,delay:0,output:"drums"}],
 ["بیس کنترل‌شده",{low:3,mid:-2,high:-1,comp:76,reverb:0,delay:0,output:"bass"}],
 ["ساز و ملودی",{low:0,mid:1,high:2,comp:30,reverb:22,delay:18,output:"audio"}]
];
function rows(){return $$("#tracklist .timeline-track")}
function rowName(row,i){return row.querySelector(".track-title")?.value||("Audio "+(i+1))}
function rowButtons(row){return [...row.querySelectorAll(".track-controls .controls button")]}
function setView(view){activeView=view;$$(".lc-tab").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$$(".lc-view").forEach(v=>v.classList.toggle("active",v.dataset.panel===view))}
$$(".lc-tab").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
function ensureSelected(){const rs=rows();if(!rs.some((r,i)=>rowName(r,i)===selected))selected=rs.length?rowName(rs[0],0):""}
function refreshTargets(){ensureSelected();for(const el of [target,routeTarget]){const old=el.value;el.innerHTML="";rows().forEach((r,i)=>{const n=rowName(r,i),o=document.createElement("option");o.value=n;o.textContent=n;el.append(o)});if(selected)el.value=selected;if(old&&[...el.options].some(o=>o.value===old))el.value=old}if(!selected){target.innerHTML='<option value="">ترکی موجود نیست</option>';routeTarget.innerHTML='<option value="">ترکی موجود نیست</option>'}}
function setSelected(name){selected=name;target.value=name;routeTarget.value=name;renderFx();renderRoute()}
function strip(row,i){
 const name=rowName(row,i),controls=row.querySelectorAll(".mini-control input"),buttons=rowButtons(row),mute=buttons[0],solo=buttons[1],gain=controls[0],pan=controls[1];
 const card=document.createElement("div");card.className="lc-strip";card.dataset.trackName=name;card.innerHTML='<div class="lc-name"></div><div class="lc-db">PEAK METER</div><div class="lc-meter"><i></i></div><div class="lc-fader-area"><input class="lc-fader" type="range" min="0" max="150" value="100" aria-label="فیدر کانال"></div><div class="lc-value">۱۰۰٪</div><div class="lc-small">PAN · L — C — R</div><input class="lc-pan" type="range" min="-100" max="100" value="0" aria-label="پن کانال"><div class="lc-buttons"><button class="lc-m">M</button><button class="lc-s">S</button></div><button class="lc-fxbtn">بازکردن رک FX</button>';
 card.querySelector(".lc-name").textContent=name;card.querySelector(".lc-name").title=name;
 const f=card.querySelector(".lc-fader"),p=card.querySelector(".lc-pan"),v=card.querySelector(".lc-value"),m=card.querySelector(".lc-m"),s=card.querySelector(".lc-s");
 f.value=gain?.value??100;p.value=pan?.value??0;v.textContent=fa(f.value)+"٪";
 f.addEventListener("input",()=>{if(gain){gain.value=f.value;gain.dispatchEvent(new Event("input",{bubbles:true}))}v.textContent=fa(f.value)+"٪"});
 p.addEventListener("input",()=>{if(pan){pan.value=p.value;pan.dispatchEvent(new Event("input",{bubbles:true}))}});
 if(mute){m.classList.toggle("on",mute.classList.contains("active"));m.onclick=()=>{mute.click();m.classList.toggle("on",mute.classList.contains("active"))}}else m.disabled=true;
 if(solo){s.classList.toggle("on",solo.classList.contains("active"));s.onclick=()=>{solo.click();s.classList.toggle("on",solo.classList.contains("active"))}}else s.disabled=true;
 card.querySelector(".lc-fxbtn").onclick=()=>{setSelected(name);setView("fx")};
 return card;
}
function renderChannels(){
 bank.innerHTML="";const rs=rows();count.textContent=fa(rs.length);
 if(!rs.length){bank.innerHTML='<div class="lc-empty">برای شروع، یک ترک صوتی اضافه کن یا فایل صوتی وارد کن.</div>';refreshTargets();return}
 rs.forEach((r,i)=>bank.append(strip(r,i)));refreshTargets();
}
function renderBuses(){
 const box=$("#lc-buses");box.innerHTML="";
 const names=[["master","مستر"],["drums","درام"],["bass","بیس"],["audio","صوت اصلی"]];
 names.forEach(([key,label])=>{const source=key==="master"?$("#master"):$('[data-bus="'+key+'"]');if(!source)return;
 const b=document.createElement("div");b.className="lc-bus";b.innerHTML='<b></b><input type="range" min="0" max="100" value="100"><div class="lc-value"></div>';b.querySelector("b").textContent=label;
 const input=b.querySelector("input"),val=b.querySelector(".lc-value");input.value=source.value;val.textContent=fa(input.value)+"٪";
 input.addEventListener("input",()=>{source.value=input.value;source.dispatchEvent(new Event("input",{bubbles:true}));val.textContent=fa(input.value)+"٪"});
 box.append(b);
 });
}
function control(label,key,min,max,step,value,unit=""){
 const wrap=document.createElement("div");wrap.className="lc-control";const lab=document.createElement("label"),a=document.createElement("span"),v=document.createElement("b"),input=document.createElement("input");
 a.textContent=label;v.textContent=value+unit;lab.append(a,v);input.type="range";input.min=min;input.max=max;input.step=step;input.value=value;
 input.addEventListener("input",()=>{const fx=get(selected);fx[key]=Number(input.value);settings[selected]=fx;v.textContent=input.value+unit;save();window.SaeidLiveAudioBridge?.setTrackFx(selected,fx)});
 wrap.append(lab,input);return wrap;
}
function renderFx(){
 const box=$("#lc-fx-controls");box.innerHTML="";if(!selected){box.innerHTML='<div class="lc-empty">ابتدا یک کانال صوتی بساز.</div>';return}
 const fx=get(selected);
 box.append(control("HIGH-PASS · LOW CUT","highpass",20,1000,5,fx.highpass," Hz"));
 box.append(control("LOW SHELF · 120 Hz","low",-12,12,.5,fx.low," dB"));
 box.append(control("LOW-MID · 250 Hz","lowMid",-12,12,.5,fx.lowMid," dB"));
 box.append(control("MID PEAK · 1.1 kHz","mid",-12,12,.5,fx.mid," dB"));
 box.append(control("PRESENCE · 4.2 kHz","presence",-12,12,.5,fx.presence," dB"));
 box.append(control("HIGH SHELF · 10 kHz","high",-12,12,.5,fx.high," dB"));
 box.append(control("LOW-PASS · HIGH CUT","lowpass",1000,20000,100,fx.lowpass," Hz"));
 box.append(control("COMP THRESHOLD","threshold",-60,0,1,fx.threshold," dB"));
 box.append(control("COMP RATIO","ratio",1,20,.5,fx.ratio,":1"));
 box.append(control("COMP ATTACK","attack",1,100,1,fx.attack," ms"));
 box.append(control("COMP RELEASE","release",10,500,5,fx.release," ms"));
 box.append(control("SATURATION / DRIVE","saturation",0,100,1,fx.saturation,"%"));
 box.append(control("REVERB SEND","reverb",0,100,1,fx.reverb,"%"));
 box.append(control("DELAY SEND","delay",0,100,1,fx.delay,"%"));
 $("#lc-presets").innerHTML="";presets.forEach(([name,values])=>{const b=document.createElement("button");b.className="lc-preset";b.textContent=name;b.onclick=()=>{settings[selected]={...defaults(),...values};save();window.SaeidLiveAudioBridge?.setTrackFx(selected,get(selected));renderFx();renderRoute()};$("#lc-presets").append(b)});
}
function renderMasterFx(){
 const box=$("#lc-master-fx");box.innerHTML="";
 [["ریورب اصلی","reverb"],["دیلی اصلی","delay"]].forEach(([name,id])=>{const source=$("#"+id);if(!source)return;const c=document.createElement("div");c.className="lc-control";const lab=document.createElement("label"),span=document.createElement("span"),val=document.createElement("b"),input=document.createElement("input");span.textContent=name;val.textContent=fa(source.value)+"٪";lab.append(span,val);input.type="range";input.min=0;input.max=100;input.value=source.value;input.addEventListener("input",()=>{source.value=input.value;source.dispatchEvent(new Event("input",{bubbles:true}));val.textContent=fa(input.value)+"٪"});c.append(lab,input);box.append(c)});
}
function renderRoute(){
 const box=$("#lc-route");box.value=selected?get(selected).output:"audio";
}
$("#lc-route").addEventListener("change",()=>{if(!selected)return;const fx=get(selected);fx.output=$("#lc-route").value;settings[selected]=fx;save();window.SaeidLiveAudioBridge?.setTrackFx(selected,fx)});
target.addEventListener("change",()=>setSelected(target.value));routeTarget.addEventListener("change",()=>setSelected(routeTarget.value));
$("#lc-add").onclick=()=>$("#addtrack")?.click();$("#lc-refresh").onclick=()=>{renderChannels();renderBuses();renderMasterFx()};
const observer=new MutationObserver(()=>{renderChannels();renderBuses();renderFx();renderRoute()});const trackRoot=$("#tracklist");if(trackRoot)observer.observe(trackRoot,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
document.addEventListener("input",e=>{if(e.target.matches(".track-title")){renderChannels();refreshTargets()}});
renderChannels();renderBuses();renderMasterFx();renderFx();renderRoute();
function tickMeters(){ $(".lc-strip").forEach(card=>{const level=window.SaeidLiveAudioBridge?.getTrackLevel(card.dataset.trackName)||0;const bar=card.querySelector(".lc-meter i");if(bar)bar.style.width=Math.round(level*100)+"%"});requestAnimationFrame(tickMeters)}
requestAnimationFrame(tickMeters);
})();