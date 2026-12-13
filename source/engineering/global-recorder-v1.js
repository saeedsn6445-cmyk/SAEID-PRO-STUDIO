/* SAEID PRO STUDIO — Global Recording Core (v1)
 * Browser/Capacitor WebView compatible; no framework dependency.
 * Isolated module for safe adoption by the existing studio.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.SaeidGlobalRecorder = api.SaeidGlobalRecorder;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const TRANSITIONS = {
    idle: new Set(['requesting']), requesting: new Set(['recording', 'error', 'idle']),
    recording: new Set(['stopping', 'error']), stopping: new Set(['saved', 'error']),
    saved: new Set(['requesting', 'idle']), error: new Set(['requesting', 'idle'])
  };
  class RecordingError extends Error {
    constructor(code, message, cause) { super(message); this.name='RecordingError'; this.code=code; if(cause!==undefined)this.cause=cause; }
  }
  class IndexedDbRecordingLibrary {
    constructor(options) {
      const o=options||{}; this.indexedDB=o.indexedDB||(typeof indexedDB!=='undefined'?indexedDB:null);
      this.dbName=o.dbName||'saeid-pro-studio-library'; this.storeName='recordings'; this.version=1;
    }
    async save(recording) {
      if(!this.indexedDB) throw new RecordingError('LIBRARY_UNAVAILABLE','ذخیره‌سازی محلی در این محیط در دسترس نیست.');
      const db=await this._open();
      return new Promise((resolve,reject)=>{
        const tx=db.transaction(this.storeName,'readwrite'); tx.objectStore(this.storeName).put(recording);
        tx.oncomplete=()=>{db.close();resolve(recording.id);};
        tx.onerror=()=>{db.close();reject(new RecordingError('LIBRARY_WRITE_FAILED','ذخیره فایل ضبط‌شده ناموفق بود.',tx.error));};
        tx.onabort=()=>{db.close();reject(new RecordingError('LIBRARY_WRITE_ABORTED','ذخیره فایل ضبط‌شده لغو شد.',tx.error));};
      });
    }
    _open() {
      return new Promise((resolve,reject)=>{
        const req=this.indexedDB.open(this.dbName,this.version);
        req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(this.storeName))db.createObjectStore(this.storeName,{keyPath:'id'});};
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(new RecordingError('LIBRARY_OPEN_FAILED','کتابخانه ضبط باز نشد.',req.error));
      });
    }
  }
  class SaeidGlobalRecorder {
    constructor(options) {
      const o=options||{};
      this.mediaDevices=o.mediaDevices||(typeof navigator!=='undefined'&&navigator.mediaDevices);
      this.MediaRecorder=o.MediaRecorder||(typeof MediaRecorder!=='undefined'&&MediaRecorder);
      this.library=o.library||new IndexedDbRecordingLibrary(o); this.now=o.now||(()=>Date.now());
      this.makeId=o.makeId||(()=> 'rec-'+this.now().toString(36)+'-'+Math.random().toString(36).slice(2,8));
      this.state='idle'; this.session=null; this.listeners=new Set(); this._startLock=false;
    }
    subscribe(listener) {
      if(typeof listener!=='function')throw new TypeError('listener must be a function');
      this.listeners.add(listener); listener(this.snapshot()); return ()=>this.listeners.delete(listener);
    }
    snapshot() {
      return Object.freeze({state:this.state,recording:this.state==='recording',metadata:this.session?{...this.session.metadata}:null});
    }
    _setState(next,detail) {
      if(this.state!==next&&!(TRANSITIONS[this.state]&&TRANSITIONS[this.state].has(next)))
        throw new RecordingError('INVALID_STATE',`تغییر وضعیت ضبط از ${this.state} به ${next} مجاز نیست.`);
      this.state=next; const event=Object.freeze({...this.snapshot(),detail:detail||null});
      this.listeners.forEach(fn=>{try{fn(event);}catch(_){/* observer isolation */}});
    }
    async start(options) {
      if(this._startLock||['requesting','recording','stopping'].includes(this.state))
        throw new RecordingError('ALREADY_ACTIVE','یک ضبط دیگر در حال اجرا یا شروع است.');
      if(!this.mediaDevices||typeof this.mediaDevices.getUserMedia!=='function')
        throw new RecordingError('MIC_UNAVAILABLE','دسترسی ضبط میکروفون در این دستگاه در دسترس نیست.');
      if(!this.MediaRecorder)throw new RecordingError('RECORDER_UNAVAILABLE','موتور ضبط مرورگر پشتیبانی نمی‌شود.');
      const o=options||{}; this._startLock=true; this._setState('requesting'); let stream;
      try {
        stream=await this.mediaDevices.getUserMedia({audio:o.audioConstraints||{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
        const mimeType=this._chooseMimeType(o.mimeType);
        const recorder=mimeType?new this.MediaRecorder(stream,{mimeType}):new this.MediaRecorder(stream);
        const metadata={id:this.makeId(),name:String(o.name||'ضبط جدید').trim().slice(0,100)||'ضبط جدید',
          category:String(o.category||'وکال').trim().slice(0,40)||'عمومی',
          targetTrackId:o.targetTrackId==null?null:String(o.targetTrackId),
          createdAt:new Date(this.now()).toISOString(),mimeType:recorder.mimeType||mimeType||'audio/webm'};
        const chunks=[];
        const completion=new Promise((resolve,reject)=>{
          recorder.ondataavailable=e=>{if(e.data&&e.data.size>0)chunks.push(e.data);};
          recorder.onerror=e=>reject(new RecordingError('RECORDING_FAILED','در هنگام ضبط خطای صوتی رخ داد.',e.error));
          recorder.onstop=()=>resolve(chunks);
        });
        this.session={stream,recorder,chunks,completion,metadata,startedAt:this.now()};
        recorder.start(o.timeslice||1000); this._setState('recording',{targetTrackId:metadata.targetTrackId});
        return this.snapshot();
      } catch(error) {
        if(stream)stream.getTracks().forEach(t=>{try{t.stop();}catch(_){}});
        this.session=null; this._setState('error',{code:error.code||'MIC_PERMISSION_OR_START_FAILED'});
        if(error instanceof RecordingError)throw error;
        throw new RecordingError('MIC_PERMISSION_OR_START_FAILED','شروع ضبط ممکن نشد؛ مجوز میکروفون و تنظیمات دستگاه را بررسی کن.',error);
      } finally { this._startLock=false; }
    }
    async stop(options) {
      if(!this.session||this.state!=='recording')throw new RecordingError('NOT_RECORDING','در حال حاضر ضبط فعالی وجود ندارد.');
      const s=this.session; this._setState('stopping');
      try {
        if(s.recorder.state!=='inactive')s.recorder.stop();
        const chunks=await s.completion; const blob=new Blob(chunks,{type:s.metadata.mimeType});
        if(!blob.size)throw new RecordingError('EMPTY_RECORDING','فایل ضبط‌شده خالی است و ذخیره نشد.');
        const result=Object.freeze({...s.metadata,durationMs:Math.max(0,this.now()-s.startedAt),size:blob.size,blob});
        if(!options||options.save!==false)await this.library.save(result);
        this._cleanup(s); this.session=null; this._setState('saved',{id:result.id,targetTrackId:result.targetTrackId,size:result.size});
        return result;
      } catch(error) {
        this._cleanup(s); this.session=null; this._setState('error',{code:error.code||'STOP_OR_SAVE_FAILED'});
        if(error instanceof RecordingError)throw error;
        throw new RecordingError('STOP_OR_SAVE_FAILED','پایان یا ذخیره ضبط با خطا روبه‌رو شد.',error);
      }
    }
    async cancel() {
      if(!this.session)return false; const s=this.session;
      if(this.state==='recording')this._setState('stopping');
      try {if(s.recorder.state!=='inactive')s.recorder.stop();await s.completion.catch(()=>[]);}
      finally {this._cleanup(s);this.session=null;this._setState('idle');}
      return true;
    }
    _cleanup(s) {if(s&&s.stream)s.stream.getTracks().forEach(t=>{try{t.stop();}catch(_){}});}
    _chooseMimeType(preferred) {
      const candidates=[preferred,'audio/webm;codecs=opus','audio/webm','audio/mp4'].filter(Boolean);
      if(typeof this.MediaRecorder.isTypeSupported!=='function')return preferred||'';
      return candidates.find(t=>this.MediaRecorder.isTypeSupported(t))||'';
    }
  }
  return {SaeidGlobalRecorder,IndexedDbRecordingLibrary,RecordingError};
});
