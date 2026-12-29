/* A thocky, clicky-clacky key press made on the fly (no audio file). Three parts:
   the click (a bright snap), the thock (a low, woody knock as the key bottoms out) and the clack (the key springing back).
   Browsers only allow sound after a key press or click, which is the only time this is called. */
let ctx:AudioContext|null=null,noise:AudioBuffer|null=null;

const vary=(v:number,by=.1)=>v*(1+(Math.random()*2-1)*by); // no two presses sound quite the same

// a burst of noise through a band: `freq` sets how dull or bright it is
function snap(c:AudioContext,at:number,freq:number,q:number,level:number){
 const src=c.createBufferSource(),band=c.createBiquadFilter(),gain=c.createGain();
 src.buffer=noise;
 band.type='bandpass';band.frequency.value=vary(freq);band.Q.value=q;
 gain.gain.value=level;
 src.connect(band).connect(gain).connect(c.destination);
 src.start(at);
}

// a tone that drops in pitch and dies fast: the hollow "thock"
function knock(c:AudioContext,at:number,freq:number,level:number){
 const osc=c.createOscillator(),gain=c.createGain(),f=vary(freq);
 osc.frequency.setValueAtTime(f,at);
 osc.frequency.exponentialRampToValueAtTime(f*.55,at+.05);
 gain.gain.setValueAtTime(level,at);
 gain.gain.exponentialRampToValueAtTime(.001,at+.06);
 osc.connect(gain).connect(c.destination);
 osc.start(at);osc.stop(at+.07);
}

// switched off for now: set to true to bring the key sound back
const SOUND=false;

export function keyClick(){
 if(!SOUND)return;
 try{
  ctx??=new AudioContext();
  if(ctx.state==='suspended')void ctx.resume();
  if(!noise){
   noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.03),ctx.sampleRate);
   const d=noise.getChannelData(0);
   for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(ctx.sampleRate*.003));
  }
  const t=ctx.currentTime;
  snap(ctx,t,3800,1.4,.5);          // click
  snap(ctx,t+.004,900,2,.7);        // body of the hit
  knock(ctx,t+.004,230,.45);        // thock
  snap(ctx,t+vary(.075,.2),2400,2,.22); // clack on the way up
 }catch{/* no audio support: stay silent */}
}
