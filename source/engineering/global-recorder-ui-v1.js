/* SAEID PRO STUDIO — Global recording UI adapter
 * Load after global-recorder-v1.js and after the main inline application script.
 */
(function(){
 'use strict';
 function boot(){
  if(!window.SaeidGlobalRecorder){console.error('Global recorder core is missing');return;}
  const recorder=window.saeidGlobalRecorder||(window.saeidGlobalRecorder=new window.SaeidGlobalRecorder());
  const topButton=document.getElementById('record');
  const status=document.getElementById('engineStatus');
  if(!topButton||typeof window.addAudioFile!=='function')return;
  let startedAt=0;
  const setStatus=(message)=>{if(status)status.textContent=message;};
  const setButtons=(active)=>{
   topButton.textContent=active?'■ پایان ضبط':'● ضبط';
   topButton.classList.toggle('active',active);
   document.querySelectorAll('[data-global-record]').forEach(b=>{b.textContent=active?'■ پایان ضبط':'● ضبط';b.classList.toggle('active',active)});
  };
  async function toggle(){
   try{
    if(recorder.state==='recording'){
     const item=await recorder.stop();
     await window.addAudioFile(item.blob,item.name);
     setButtons(false);setStatus('ضبط ذخیره شد و به ترک‌های استودیو اضافه شد');
     return;
    }
    const name=window.prompt('نام فایل ضبط','ضبط '+new Date().toLocaleString('fa-IR'))||'ضبط جدید';
    const category=window.prompt('دسته‌بندی فایل','وکال')||'عمومی';
    await recorder.start({name,category,targetTrackId:null});
    startedAt=Date.now();setButtons(true);setStatus('ضبط فعال است · هر زمان خواستی از دکمه ضبط پایان بده');
   }catch(error){
    setButtons(false);setStatus(error&&error.message?error.message:'خطا در سیستم ضبط');
    console.error('Global recording error',error);
   }
  }
  topButton.onclick=toggle;
  const floating=document.createElement('button');
  floating.type='button';floating.dataset.globalRecord='true';floating.className='global-record-fab danger';
  floating.textContent='● ضبط';floating.setAttribute('aria-label','ضبط سراسری');
  Object.assign(floating.style,{position:'fixed',bottom:'18px',left:'18px',zIndex:'9999',boxShadow:'0 8px 28px #0008'});
  floating.onclick=toggle;document.body.appendChild(floating);
  recorder.subscribe(event=>{setButtons(event.state==='recording');});
  window.saeidGlobalRecording=recorder;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();