/* SAEID PRO STUDIO V10 transport clock with pause/resume continuity */
(()=>{
 class SaeidTransportEngine {
  constructor({bpm,swing,loopSteps,lookAhead=.12}){this.bpm=bpm;this.swing=swing;this.loopSteps=loopSteps;this.lookAhead=lookAhead;this.step=0;this.nextTime=0;this.running=false;this.pausedRemaining=0;}
  start(ctx,at=ctx.currentTime+.05){this.step=0;this.nextTime=at;this.pausedRemaining=0;this.running=true;}
  pause(ctx){if(!this.running)return;this.pausedRemaining=Math.max(0,this.nextTime-ctx.currentTime);this.running=false;}
  resume(ctx){if(this.running)return;this.nextTime=ctx.currentTime+this.pausedRemaining;this.pausedRemaining=0;this.running=true;}
  stop(){this.running=false;this.step=0;this.nextTime=0;this.pausedRemaining=0;}
  pump(ctx,callback){if(!this.running)return;let count=0;while(this.nextTime<ctx.currentTime+this.lookAhead){const bpm=Math.max(20,Math.min(300,Number(this.bpm())||120));const interval=60/bpm/4;const swing=Math.max(0,Math.min(75,Number(this.swing())||0))/100;const i=this.step;callback({step:i,time:this.nextTime+(i%2?swing*interval*.48:0),beatTime:this.nextTime,interval,bar:Math.floor(i/16),beat:Math.floor(i/4)%4,stepInBar:i%16});this.nextTime+=interval;this.step=(i+1)%Math.max(1,Math.min(256,Number(this.loopSteps())||16));count++;}return count;}
 }
 window.SaeidTransportEngine=SaeidTransportEngine;
})();
