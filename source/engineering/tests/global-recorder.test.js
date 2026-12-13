'use strict';
const assert=require('node:assert/strict');
const {SaeidGlobalRecorder,RecordingError}=require('../global-recorder-v1.js');
class FakeTrack{constructor(){this.stopped=false;}stop(){this.stopped=true;}}
class FakeMediaRecorder{
  static isTypeSupported(type){return type==='audio/webm';}
  constructor(stream,options){this.stream=stream;this.mimeType=(options&&options.mimeType)||'audio/webm';this.state='inactive';}
  start(){this.state='recording';}
  stop(){this.state='inactive';this.ondataavailable({data:new Blob(['voice'],{type:this.mimeType})});this.onstop();}
}
(async()=>{
  let saved=null,now=1000;const track=new FakeTrack();
  const recorder=new SaeidGlobalRecorder({mediaDevices:{getUserMedia:async()=>({getTracks:()=>[track]})},
    MediaRecorder:FakeMediaRecorder,library:{save:async item=>{saved=item;return item.id;}},
    now:()=>now,makeId:()=> 'rec-test-1'});
  const events=[];recorder.subscribe(e=>events.push(e.state));
  await recorder.start({name:'وکال اصلی',category:'وکال',targetTrackId:'lead-1'});
  assert.equal(recorder.state,'recording');
  await assert.rejects(()=>recorder.start(),e=>e instanceof RecordingError&&e.code==='ALREADY_ACTIVE');
  now=4250;const result=await recorder.stop();
  assert.equal(result.name,'وکال اصلی');assert.equal(result.category,'وکال');
  assert.equal(result.targetTrackId,'lead-1');assert.equal(result.durationMs,3250);
  assert.equal(result.size,5);assert.equal(saved.id,'rec-test-1');
  assert.equal(track.stopped,true);assert.equal(recorder.state,'saved');
  assert.deepEqual(events,['idle','requesting','recording','stopping','saved']);
  const denied=new SaeidGlobalRecorder({mediaDevices:{getUserMedia:async()=>{throw new Error('denied');}},
    MediaRecorder:FakeMediaRecorder,library:{save:async()=>{}}});
  await assert.rejects(()=>denied.start(),e=>e instanceof RecordingError&&e.code==='MIC_PERMISSION_OR_START_FAILED');
  assert.equal(denied.state,'error');
  console.log('global-recorder: 2 scenarios passed');
})().catch(error=>{console.error(error);process.exitCode=1;});
