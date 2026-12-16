/* SAEID PRO STUDIO V10.34 · Advanced Live Mixing Desk / channel processing rack */
(()=>{
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.createElement("section");root.id="saeid-live-console";
const storeKey="saeid-live-console-fx-v1032";
const defaults=()=>({phaseInvert:false,highpass:25,inputTrim:0,low:0,lowMid:0,mid:0,presence:0,high:0,lowpass:20000,threshold:-18,knee:8,ratio:3,attack:8,release:120,saturation:0,comp:0,reverb:0,delay:0,output:"audio"});
let settings={};try{settings=JSON.parse(localStorage.getItem(storeKey)||"{}")||{}}catch(_){}
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number(v)||0));
function get(name){return {...defaults(),...(settings[name]||{})}}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(settings))}catch(_){}}
window.SaeidLiveConsoleFx={get,all:()=>settings};
const style=document.createElement("style");
style.textContent=`
#mixer>.panelhead,#mixer>#mixchannels,#mixer>.grid2{display:none!important}
#saeid-live-console{direction:rtl;margin:0 0 16px;padding:13px;border:1px solid #45413a;border-radius:12px;background:radial-gradient(ellipse at 50% -18%,#a9782930,transparent 48%),linear-gradient(145deg,#191a1b,#0d0e0f 68%,#171512);box-shadow:0 22px 58px #000b,inset 0 1px #ffffff12;color:#e8e4dc;font-family:inherit}
#saeid-live-console *{box-sizing:border-box}
#saeid-live-console .lc-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:5px 3px 13px;border-bottom:1px solid #484035}
#saeid-live-console .lc-brand{font-size:15px;font-weight:950;letter-spacing:.09em;color:#f5eee2}
#saeid-live-console .lc-sub{font-size:10px;color:#a89d8a;margin-top:4px}
#saeid-live-console .lc-status{display:flex;gap:6px;flex-wrap:wrap}
#saeid-live-console .lc-chip{padding:5px 9px;border:1px solid #514632;border-radius:5px;background:linear-gradient(180deg,#25221c,#111);color:#c4b99f;font-size:9px;box-shadow:inset 0 1px #ffffff0c}
#saeid-live-console .lc-chip b{color:#f2b84b;margin-right:4px}
#saeid-live-console .lc-tabs{display:flex;gap:6px;overflow:auto;padding:12px 0}
#saeid-live-console .lc-tab{flex:0 0 auto;padding:9px 14px;border:1px solid #4b4438;border-radius:5px;background:linear-gradient(180deg,#2b2a27,#171717);color:#c9c1b2;font-size:10px;font-weight:850;box-shadow:0 2px 3px #0008,inset 0 1px #ffffff14}
#saeid-live-console .lc-tab.active{background:linear-gradient(180deg,#76521e,#3e2d15);border-color:#d29b3b;color:#fff4dc;box-shadow:0 0 0 1px #d29b3b33,inset 0 1px #fff3}
#saeid-live-console .lc-view{display:none}#saeid-live-console .lc-view.active{display:block}
#saeid-live-console .lc-section{padding:12px;margin:0 0 10px;border:1px solid #393630;border-radius:8px;background:linear-gradient(155deg,#20201e,#111211);box-shadow:inset 0 1px #ffffff0a,0 8px 18px #0005}
#saeid-live-console .lc-section-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
#saeid-live-console .lc-section-head b{font-size:11px;letter-spacing:.06em;color:#e8dfce}
#saeid-live-console .lc-actions{display:flex;gap:6px;flex-wrap:wrap}
#saeid-live-console button{font:inherit;cursor:pointer}
#saeid-live-console .lc-btn{padding:8px 11px;border:1px solid #62543b;border-radius:5px;background:linear-gradient(180deg,#35312a,#1b1a17);color:#eee4d0;font-size:10px;box-shadow:0 2px 3px #0008,inset 0 1px #ffffff14}
#saeid-live-console .lc-btn.primary{border-color:#d6a64d;background:linear-gradient(180deg,#8b6328,#493116);color:#fff3d8}
#saeid-live-console .lc-bank{display:flex;gap:7px;overflow-x:auto;padding:4px 2px 13px;scroll-snap-type:x mandatory;align-items:stretch;overscroll-behavior-x:contain}
#saeid-live-console .lc-strip{position:relative;flex:0 0 132px;min-height:332px;padding:9px 8px 10px;border:1px solid #4a453b;border-radius:6px;background:linear-gradient(165deg,#34332f 0%,#252522 17%,#171817 62%,#101110 100%);box-shadow:inset 0 1px #ffffff20,inset 0 -2px #000b,0 7px 14px #0008;display:flex;flex-direction:column;align-items:center;gap:7px;scroll-snap-align:start}
#saeid-live-console .lc-strip:after{content:"";position:absolute;top:0;left:8px;right:8px;height:2px;background:linear-gradient(90deg,#70501f,#d5a74e,#70501f);opacity:.85}
#saeid-live-console .lc-strip.master{border-color:#bd9146;box-shadow:0 0 16px #c18b3024,inset 0 1px #ffffff20}
#saeid-live-console .lc-strip .lc-name{width:100%;padding:7px 4px 6px;border:1px solid #5b5140;border-radius:3px;background:linear-gradient(180deg,#151514,#080909);color:#f3e7d0;text-align:center;font-size:10px;font-weight:950;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.04em;box-shadow:inset 0 1px 5px #000}
#saeid-live-console .lc-db{font-size:8px;color:#b9a77f;font-variant-numeric:tabular-nums;letter-spacing:.13em}
#saeid-live-console .lc-gr{font-size:8px;color:#69d8c8;font-variant-numeric:tabular-nums;letter-spacing:.08em}
#saeid-live-console .lc-meter{width:9px;height:82px;border-radius:2px;background:repeating-linear-gradient(to top,#262722 0 5px,#111 5px 7px);border:1px solid #5b5546;overflow:hidden;position:relative;box-shadow:inset 0 0 5px #000}
#saeid-live-console .lc-meter i{position:absolute;bottom:0;left:0;right:0;width:100%;height:0;background:linear-gradient(to top,#46a66c 0 65%,#c7c34d 78%,#e6a23e 91%,#d64c37 100%);transition:height .07s}
#saeid-live-console .lc-fader-area{height:112px;width:100%;display:flex;justify-content:center;align-items:center;position:relative;border:1px solid #3d3a33;border-radius:4px;background:linear-gradient(90deg,#111 0%,#242320 48%,#111 100%);box-shadow:inset 0 0 7px #000}
#saeid-live-console .lc-fader-area:before{content:"";position:absolute;left:50%;top:10px;bottom:10px;width:2px;background:repeating-linear-gradient(to bottom,#8c8067 0 1px,transparent 1px 9px);opacity:.65}
#saeid-live-console .lc-fader{position:relative;z-index:1;width:102px;transform:rotate(-90deg);accent-color:#e0ad4e;cursor:grab}
#saeid-live-console .lc-fader::-webkit-slider-runnable-track{height:4px;background:linear-gradient(90deg,#5b5548,#aaa08b,#5b5548);border:1px solid #080808}
#saeid-live-console .lc-fader::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:25px;margin-top:-11px;border:1px solid #e5c27b;border-radius:3px;background:linear-gradient(90deg,#5b5345,#d5c6a5 35%,#82745d 65%,#29251e);box-shadow:0 2px 5px #000c}
#saeid-live-console .lc-fader:focus-visible,#saeid-live-console input:focus-visible,#saeid-live-console select:focus-visible{outline:2px solid #e3b45b;outline-offset:3px}
#saeid-live-console .lc-pan{width:100%;accent-color:#d5a64d}
#saeid-live-console .lc-small{font-size:8px;color:#b1a58d;letter-spacing:.08em}
#saeid-live-console .lc-buttons{display:flex;gap:7px}
#saeid-live-console .lc-buttons button{min-width:34px;padding:6px 8px;border:1px solid #625a4c;border-radius:4px;background:linear-gradient(180deg,#3b3933,#1b1b19);color:#d8d0c0;font-size:9px;font-weight:900;box-shadow:0 2px 3px #0008,inset 0 1px #ffffff16}
#saeid-live-console .lc-buttons button.on{background:linear-gradient(180deg,#b77d2a,#674419);border-color:#e6b95e;color:#fff5df;box-shadow:0 0 9px #c58b3333}
#saeid-live-console .lc-fxbtn{width:100%;padding:7px 5px;border:1px solid #65543a;border-radius:4px;background:linear-gradient(180deg,#4b3b24,#211b13);color:#f0d7a8;font-size:9px;box-shadow:0 2px 3px #0008}
#saeid-live-console .lc-empty{padding:25px;color:#b1a58d;text-align:center;font-size:11px}
#saeid-live-console .lc-buses{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#saeid-live-console .lc-bus{padding:10px;border:1px solid #494236;border-radius:6px;background:linear-gradient(145deg,#302e28,#171817)}
#saeid-live-console .lc-bus b{display:block;font-size:10px;margin-bottom:7px;color:#ead8b6}
#saeid-live-console .lc-bus input{width:100%;accent-color:#d6a34a}
#saeid-live-console .lc-value{font-size:10px;color:#e0c58f;font-variant-numeric:tabular-nums}
#saeid-live-console .lc-fx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#saeid-live-console .lc-control{display:grid;gap:7px;padding:10px;border:1px solid #403c33;border-radius:6px;background:linear-gradient(145deg,#262520,#121312)}
#saeid-live-console .lc-control label{font-size:10px;color:#c9bea8;display:flex;justify-content:space-between;gap:8px}
#saeid-live-console .lc-control label b{color:#e8b65b}
#saeid-live-console .lc-control input{width:100%;accent-color:#d5a64d}
#saeid-live-console .lc-control select{width:100%;padding:8px;border:1px solid #5a503f;border-radius:4px;background:#141412;color:#f1e7d4}
#saeid-live-console .lc-phase{padding:10px;border:1px solid #52627c;border-radius:8px;background:linear-gradient(180deg,#24384b,#111c2a);color:#d9e9ff;font-weight:800}
#saeid-live-console .lc-phase.active{border-color:#ffbd62;background:linear-gradient(180deg,#70491e,#302112);color:#fff0cf;box-shadow:0 0 14px #ffbd6233}
#saeid-live-console .lc-preset-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#saeid-live-console .lc-preset{padding:11px 8px;border:1px solid #534936;border-radius:5px;background:linear-gradient(180deg,#373228,#1b1a16);color:#e8d9bd;font-size:10px;text-align:center;box-shadow:0 2px 3px #0008,inset 0 1px #ffffff10}
#saeid-live-console .lc-preset:active{border-color:#e2b65f;background:linear-gradient(180deg,#755222,#382914)}
#saeid-live-console .lc-route-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
#saeid-live-console .lc-note{font-size:10px;color:#a99e88;line-height:1.9}
#saeid-live-console .lc-fx-target{min-width:150px;padding:8px;border:1px solid #5a503f;border-radius:4px;background:#141412;color:#f1e7d4}
@media(max-width:700px){#saeid-live-console{padding:9px}#saeid-live-console .lc-strip{flex-basis:126px;min-height:325px}#saeid-live-console .lc-buses{grid-template-columns:repeat(2,minmax(0,1fr))}#saeid-live-console .lc-fx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#saeid-live-console .lc-preset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:380px){#saeid-live-console .lc-fx-grid{grid-template-columns:1fr}}
`;
/* V10.34 premium illuminated live-desk override */
style.textContent += `
#saeid-live-console{position:relative;padding:clamp(11px,1.5vw,20px);border:1px solid #40516b;border-radius:18px;background:radial-gradient(ellipse at 12% 0%,#31d9ce20,transparent 35%),radial-gradient(ellipse at 88% 5%,#8c6dff1b,transparent 38%),linear-gradient(145deg,#151e2b,#0a1019 72%,#111723);box-shadow:0 24px 70px #000a,inset 0 1px #ffffff18;color:#f2f6ff}
#saeid-live-console:before{content:"";position:absolute;inset:0 12px auto;height:2px;border-radius:9px;background:linear-gradient(90deg,transparent,#41e4d6 22%,#907cff 52%,#ffbd62 78%,transparent)}
#saeid-live-console .lc-head{padding:8px 3px 16px;border-color:#34465e}
#saeid-live-console .lc-brand{font-size:clamp(15px,1.7vw,20px);letter-spacing:.11em;color:#f4f8ff;text-shadow:0 0 22px #4adfd533}
#saeid-live-console .lc-sub{color:#9aaec6;font-size:11px}
#saeid-live-console .lc-chip{border:1px solid #344b62;border-radius:7px;background:linear-gradient(180deg,#1b2a3c,#101722);color:#b7c8df}
#saeid-live-console .lc-chip b{color:#56ead9}
#saeid-live-console .lc-tabs{padding:14px 0;gap:8px}
#saeid-live-console .lc-tab{border:1px solid #3a4c65;border-radius:9px;background:linear-gradient(180deg,#26364c,#141e2c);color:#c2d0e2;min-height:39px}
#saeid-live-console .lc-tab.active{background:linear-gradient(135deg,#15545a,#263e70);border-color:#4be6d6;color:#fff;box-shadow:0 0 0 1px #4be6d633,0 0 22px #39d7d022}
#saeid-live-console .lc-section{border:1px solid #33455d;border-radius:14px;background:linear-gradient(155deg,#182435,#0c131e);box-shadow:inset 0 1px #ffffff0d,0 12px 26px #0005}
#saeid-live-console .lc-section-head b{color:#e8f1ff;font-size:12px;letter-spacing:.07em}
#saeid-live-console .lc-btn{border:1px solid #40546e;border-radius:8px;background:linear-gradient(180deg,#293b53,#131e2d);color:#e5eefb}
#saeid-live-console .lc-btn.primary{border-color:#49dccc;background:linear-gradient(135deg,#087d82,#285c9b 70%,#654caa);color:white;box-shadow:0 5px 18px #1b9d9a35}
#saeid-live-console .lc-bank{gap:10px;padding:7px 3px 16px}
#saeid-live-console .lc-strip{flex-basis:clamp(118px,12vw,148px);min-height:370px;padding:11px 9px 12px;gap:9px;border:1px solid #40516a;border-radius:12px;background:linear-gradient(165deg,#2a3a50,#1b2738 20%,#101925 66%,#0b111a);box-shadow:inset 0 1px #ffffff24,inset 0 -2px #000b,0 12px 25px #0008}
#saeid-live-console .lc-strip:after{left:10px;right:10px;height:3px;border-radius:9px;background:linear-gradient(90deg,#286d77,#45e6d4,#8b7bff,#e6ad59);box-shadow:0 0 12px #45e6d444}
#saeid-live-console .lc-strip.master{border-color:#e4b15b;box-shadow:0 0 22px #e4b15b20,inset 0 1px #ffffff24}
#saeid-live-console .lc-strip .lc-name{padding:8px 5px;border:1px solid #40536c;border-radius:7px;background:linear-gradient(180deg,#111c2a,#080e17);color:#effaff;font-size:11px;letter-spacing:.07em}
#saeid-live-console .lc-db{color:#7fe9df;font-size:9px}#saeid-live-console .lc-db.clip{color:#ff6477;text-shadow:0 0 10px #ff334d99}
#saeid-live-console .lc-meter{height:100px;width:12px;border-radius:4px;border:1px solid #42546c;background:repeating-linear-gradient(to top,#1c2a3b 0 5px,#0b111a 5px 7px);box-shadow:inset 0 0 7px #000}
#saeid-live-console .lc-meter i{background:linear-gradient(to top,#27c78a 0 62%,#b4df58 78%,#ffbd62 91%,#ff5c71 100%);filter:drop-shadow(0 0 5px #42e8d577)}
#saeid-live-console .lc-fader-area{height:126px;border:1px solid #34465e;border-radius:8px;background:linear-gradient(90deg,#080e17,#1c2a3d 48%,#080e17);box-shadow:inset 0 0 12px #000}
#saeid-live-console .lc-fader-area:before{background:repeating-linear-gradient(to bottom,#8fa6c0 0 1px,transparent 1px 9px);opacity:.7}
#saeid-live-console .lc-fader{accent-color:#48e5d5}
#saeid-live-console .lc-fader::-webkit-slider-runnable-track{background:linear-gradient(90deg,#52657d,#d3e2ef,#52657d);border-color:#101722}
#saeid-live-console .lc-fader::-webkit-slider-thumb{border-color:#b8fff4;border-radius:5px;background:linear-gradient(90deg,#287c80,#d9fff8 35%,#478c92 68%,#173c48);box-shadow:0 2px 8px #000d,0 0 10px #42e8d566}
#saeid-live-console .lc-value{color:#6fe9db;font-size:11px;font-weight:900;font-variant-numeric:tabular-nums}
#saeid-live-console .lc-small{color:#9eb2ca}
#saeid-live-console .lc-pan{accent-color:#927cff}
#saeid-live-console .lc-buttons button{min-width:37px;border:1px solid #40536c;border-radius:7px;background:linear-gradient(180deg,#293b52,#111c2a);color:#dce8f8}
#saeid-live-console .lc-buttons button.on{border-color:#ffbd62;background:linear-gradient(180deg,#9a6526,#533615);color:#fff7e8;box-shadow:0 0 13px #ffbd6233}
#saeid-live-console .lc-fxbtn{padding:9px 6px;border:1px solid #5a5b8b;border-radius:8px;background:linear-gradient(135deg,#30315a,#172d43);color:#d9d7ff;font-weight:800}
#saeid-live-console .lc-bus{border:1px solid #3b506a;border-radius:10px;background:linear-gradient(145deg,#1c2b40,#101722)}
#saeid-live-console .lc-bus b{color:#e5f0ff}
#saeid-live-console .lc-bus input,#saeid-live-console .lc-control input{accent-color:#4be3d5}
#saeid-live-console .lc-control{border:1px solid #3a4d66;border-radius:10px;background:linear-gradient(145deg,#1c2a3d,#101722)}
#saeid-live-console .lc-control label{color:#c0d0e3}
#saeid-live-console .lc-control label b{color:#63e7d9}
#saeid-live-console .lc-control select,#saeid-live-console .lc-fx-target{border:1px solid #40546e;border-radius:8px;background:#0d1724;color:#eaf2ff}
#saeid-live-console .lc-preset{border:1px solid #465a74;border-radius:9px;background:linear-gradient(145deg,#293a52,#121e2d);color:#e5efff}
#saeid-live-console .lc-note{color:#9eb0c6;line-height:2}
#saeid-live-console .lc-empty{color:#9fb4ca}
@media(max-width:700px){#saeid-live-console .lc-strip{flex-basis:124px;min-height:356px}#saeid-live-console .lc-fader-area{height:116px}}
`;

document.head.append(style);
root.innerHTML=`
 <div class="lc-head"><div><div class="lc-brand">SAEID · LIVE MIXING CONSOLE <span style="color:#e4b45c">V10.34</span></div><div class="lc-sub">کنسول زندهٔ چندکاناله · فیدر مستقل · پردازش کانال · مسیردهی باس · افکت‌های ارسال</div></div><div class="lc-status"><span class="lc-chip">CHANNELS <b id="lc-count">۰</b></span><span class="lc-chip">BUS <b>۴</b></span><span class="lc-chip">FX ENGINE <b>ONLINE</b></span></div></div>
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
 ["ووکال شفاف",{low:-2,mid:1.5,high:3,threshold:-22,ratio:3.2,attack:8,release:130,reverb:12,delay:4,output:"audio"}],
 ["رپ / تراپ",{low:-3,mid:3.5,high:4,threshold:-27,ratio:5,attack:4,release:90,reverb:8,delay:12,output:"audio"}],
 ["دابل و ادلیب",{low:-1,mid:2,high:5,threshold:-20,ratio:2.5,attack:10,release:160,reverb:28,delay:36,output:"audio"}],
 ["درام پانچ",{low:2,mid:0,high:2,threshold:-18,ratio:4.5,attack:18,release:100,reverb:0,delay:0,output:"drums"}],
 ["بیس کنترل‌شده",{low:3,mid:-2,high:-1,threshold:-30,ratio:6,attack:15,release:180,reverb:0,delay:0,output:"bass"}],
 ["ساز و ملودی",{low:0,mid:1,high:2,threshold:-16,ratio:2,attack:20,release:220,reverb:22,delay:18,output:"audio"}]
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
 const card=document.createElement("div");card.className="lc-strip";card.dataset.trackName=name;card.innerHTML='<div class="lc-name"></div><div class="lc-db">PEAK METER</div><div class="lc-gr">GR 0.0 dB</div><div class="lc-meter"><i></i></div><div class="lc-fader-area"><input class="lc-fader" type="range" min="-60" max="3.5" step="0.1" value="0" aria-label="فیدر کانال بر حسب دسی‌بل"></div><div class="lc-value">۱۰۰٪</div><div class="lc-small">PAN · L — C — R</div><input class="lc-pan" type="range" min="-100" max="100" value="0" aria-label="پن کانال"><div class="lc-buttons"><button class="lc-m">M</button><button class="lc-s">S</button></div><button class="lc-fxbtn">بازکردن رک FX</button>';
 card.querySelector(".lc-name").textContent=name;card.querySelector(".lc-name").title=name;
 const f=card.querySelector(".lc-fader"),p=card.querySelector(".lc-pan"),v=card.querySelector(".lc-value"),m=card.querySelector(".lc-m"),s=card.querySelector(".lc-s");
 const gainRatio=Number(gain?.value??100)/100;const currentDb=gainRatio>0?20*Math.log10(gainRatio):-60;f.value=clamp(currentDb,-60,3.5);p.value=pan?.value??0;v.textContent=(Number(f.value)<=-60?"−∞":Number(f.value).toFixed(1))+" dB";
 f.addEventListener("input",()=>{if(gain){gain.value=Math.round((Number(f.value)<=-60?0:Math.pow(10,Number(f.value)/20))*100);gain.dispatchEvent(new Event("input",{bubbles:true}))}v.textContent=(Number(f.value)<=-60?"−∞":Number(f.value).toFixed(1))+" dB"});
 p.addEventListener("input",()=>{if(pan){pan.value=p.value;pan.dispatchEvent(new Event("input",{bubbles:true}))}});
 if(mute){m.classList.toggle("on",mute.classList.contains("active"));m.onclick=()=>{mute.click();m.classList.toggle("on",mute.classList.contains("active"))}}else m.disabled=true;
 if(solo){s.classList.toggle("on",solo.classList.contains("active"));s.onclick=()=>{solo.click();s.classList.toggle("on",solo.classList.contains("active"))}}else s.disabled=true;
 card.querySelector(".lc-fxbtn").onclick=()=>{setSelected(name);setView("fx")};
 return card;
}
function busStrip(key,label,source){
 if(!source)return null;
 const card=document.createElement("div");card.className="lc-strip bus"+(key==="master"?" master":"");card.dataset.busKey=key;
 card.innerHTML='<div class="lc-name"></div><div class="lc-db">BUS OUTPUT</div><div class="lc-gr">LEVEL CONTROL</div><div class="lc-meter"><i></i></div><div class="lc-fader-area"><input class="lc-fader" type="range" min="0" max="100" step="1" aria-label="سطح باس"></div><div class="lc-value"></div><div class="lc-small">OUTPUT LEVEL</div><div class="lc-buttons"><span class="lc-chip">BUS</span></div><button class="lc-fxbtn">کنترل باس و مستر</button>';
 card.querySelector(".lc-name").textContent=label;
 const f=card.querySelector(".lc-fader"),v=card.querySelector(".lc-value");
 f.value=source.value;v.textContent=fa(f.value)+"٪";
 f.addEventListener("input",()=>{source.value=f.value;source.dispatchEvent(new Event("input",{bubbles:true}));v.textContent=fa(f.value)+"٪"});
 card.querySelector(".lc-fxbtn").onclick=()=>setView("buses");
 return card;
}
function renderChannels(){
 bank.innerHTML="";const rs=rows();
 const busDefs=[["master","MASTER",$("#master")],["drums","DRUM BUS", $('[data-bus="drums"]')],["bass","BASS BUS", $('[data-bus="bass"]')],["audio","AUDIO BUS", $('[data-bus="audio"]')]];
 busDefs.forEach(([key,label,source])=>{const card=busStrip(key,label,source);if(card)bank.append(card)});
 count.textContent=fa(rs.length+busDefs.filter(x=>x[2]).length);
 if(!rs.length){const empty=document.createElement("div");empty.className="lc-empty";empty.textContent="باس‌های اصلی آماده‌اند؛ با افزودن ترک صوتی، استریپ مستقل آن نیز به این میز اضافه می‌شود.";bank.append(empty);refreshTargets();return}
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
 box.append(control("INPUT TRIM · PRE EQ","inputTrim",-24,24,.5,fx.inputTrim," dB"));
 const phase=document.createElement("button");phase.type="button";phase.className="lc-phase"+(fx.phaseInvert?" active":"");phase.textContent=fx.phaseInvert?"Ø · قطبیت معکوس":"Ø · قطبیت عادی";phase.setAttribute("aria-pressed",String(!!fx.phaseInvert));phase.onclick=()=>{fx.phaseInvert=!fx.phaseInvert;settings[selected]=fx;save();window.SaeidLiveAudioBridge?.setTrackFx(selected,fx);phase.classList.toggle("active",fx.phaseInvert);phase.textContent=fx.phaseInvert?"Ø · قطبیت معکوس":"Ø · قطبیت عادی";phase.setAttribute("aria-pressed",String(!!fx.phaseInvert))};box.append(phase);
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
 const dynamics=window.SaeidLiveAudioBridge?.getMasterDynamics?.()||{threshold:-8,ratio:12,attack:3,release:180};
 [["آستانه لیمیتر","threshold",-24,-1,.5," dB"],["نسبت لیمیتر","ratio",2,20,.5,":1"],["حمله لیمیتر","attack",1,50,1," ms"],["رهایی لیمیتر","release",50,500,5," ms"]].forEach(([name,key,min,max,step,unit])=>{const c=document.createElement("div");c.className="lc-control";const lab=document.createElement("label"),span=document.createElement("span"),val=document.createElement("b"),input=document.createElement("input");span.textContent=name;val.textContent=Number(dynamics[key]).toFixed(key==="ratio"?1:0)+unit;lab.append(span,val);input.type="range";input.min=min;input.max=max;input.step=step;input.value=dynamics[key];input.addEventListener("input",()=>{dynamics[key]=Number(input.value);val.textContent=Number(input.value).toFixed(key==="ratio"?1:0)+unit;window.SaeidLiveAudioBridge?.setMasterDynamics?.(dynamics)});c.append(lab,input);box.append(c)});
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
function tickMeters(){
 $(".lc-strip[data-track-name]").forEach(card=>{const meter=window.SaeidLiveAudioBridge?.getTrackMeter(card.dataset.trackName)||{rms:0,peak:0,reduction:0};const level=meter.rms||0;const bar=card.querySelector(".lc-meter i");if(bar)bar.style.height=Math.round(level*100)+"%";const db=card.querySelector(".lc-db");if(db){const peak=meter.peak||0;const gr=card.querySelector(".lc-gr");db.textContent=peak>.0001?"PK "+(20*Math.log10(peak)).toFixed(1)+" dB":"PK −∞ dB";if(gr)gr.textContent="GR "+Math.abs(Math.min(0,meter.reduction||0)).toFixed(1)+" dB";db.classList.toggle("clip",peak>=.98)}});
 $(".lc-strip[data-bus-key]").forEach(card=>{const key=card.dataset.busKey;const meter=key==="master"?window.SaeidLiveAudioBridge?.getMasterMeter?.():window.SaeidLiveAudioBridge?.getBusMeter?.(key);if(!meter)return;const bar=card.querySelector(".lc-meter i");if(bar)bar.style.height=Math.round((meter.rms||0)*100)+"%";const db=card.querySelector(".lc-db");if(db){const peak=meter.peak||0;db.textContent=peak>.0001?"PK "+(20*Math.log10(peak)).toFixed(1)+" dB":"PK −∞ dB";db.classList.toggle("clip",peak>=.98)}});
 requestAnimationFrame(tickMeters)
}
requestAnimationFrame(tickMeters);
})();