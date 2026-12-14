/* SAEID PRO STUDIO V10.25 per-track vocal processing chain */
(()=>{
 const defaults=Object.freeze({enabled:false,highpass:80,lowShelf:0,presence:0,deEss:0,compression:0});
 const clamp=(v,min,max,fallback)=>{const n=Number(v);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):fallback};
 function normalize(value){
  const v=value&&typeof value==="object"?value:{};
  return {enabled:!!v.enabled,highpass:clamp(v.highpass,40,180,defaults.highpass),lowShelf:clamp(v.lowShelf,-6,6,defaults.lowShelf),presence:clamp(v.presence,-6,6,defaults.presence),deEss:clamp(v.deEss,0,100,defaults.deEss),compression:clamp(v.compression,0,100,defaults.compression)};
 }
 function connect(context,source,destination,settings){
  const s=normalize(settings);
  if(!s.enabled){source.connect(destination);return {nodes:[],settings:s}}
  const hp=context.createBiquadFilter();hp.type="highpass";hp.frequency.value=s.highpass;hp.Q.value=.707;
  const low=context.createBiquadFilter();low.type="lowshelf";low.frequency.value=180;low.gain.value=s.lowShelf;
  const presence=context.createBiquadFilter();presence.type="peaking";presence.frequency.value=3500;presence.Q.value=1;presence.gain.value=s.presence;
  const deEss=context.createBiquadFilter();deEss.type="peaking";deEss.frequency.value=6500;deEss.Q.value=2;deEss.gain.value=-s.deEss*.18;
  const compressor=context.createDynamicsCompressor();compressor.threshold.value=-18-s.compression*.22;compressor.knee.value=18;compressor.ratio.value=1+s.compression*.09;compressor.attack.value=.008;compressor.release.value=.14;
  source.connect(hp);hp.connect(low);low.connect(presence);presence.connect(deEss);deEss.connect(compressor);compressor.connect(destination);
  return {nodes:[hp,low,presence,deEss,compressor],settings:s};
 }
 window.SaeidVocalProcessingEngine=Object.freeze({defaults,normalize,connect});
})();
