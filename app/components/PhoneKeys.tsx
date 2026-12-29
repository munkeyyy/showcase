"use client";
import {useEffect,useRef} from 'react';
import {keyClick} from '../lib/keyClick';

// each key on the photo as [centre x, centre y, width, height], in pixels of phone-frame.webp (830 × 1442)
const W=830,H=1442;
const KEYS:Record<string,[number,number,number,number]>={
  call:[140,808,134,84],
  pad:[420,817,80,81], // only the black centre of the trackpad, inside its silver ring
  back:[560,820,134,108],
  q:[100,907,68,86],
  w:[171,920,68,86],
  e:[242,929,68,86],
  r:[313,936,68,86],
  t:[384,940,68,86],
  y:[454,942,68,86],
  u:[524,940,68,86],
  i:[595,933,68,86],
  o:[666,924,68,86],
  p:[737,909,68,86],
  a:[98,1008,68,86],
  s:[170,1022,68,86],
  d:[241,1032,68,86],
  f:[313,1038,68,86],
  g:[384,1042,68,86],
  h:[454,1043,68,86],
  j:[523,1041,68,86],
  k:[593,1036,68,86],
  l:[665,1027,68,86],
  del:[738,1010,68,86],
  alt:[96,1105,68,86],
  z:[168,1121,68,86],
  x:[240,1132,68,86],
  c:[312,1139,68,86],
  v:[382,1143,68,86],
  b:[452,1144,68,86],
  n:[521,1142,68,86],
  m:[592,1136,68,86],
  '$':[665,1126,68,86],
  enter:[740,1111,68,86],
  shiftl:[171,1212,86,80],
  zero:[258,1221,70,80],
  space:[420,1227,206,80],
  sym:[571,1225,78,80],
  shiftr:[666,1214,88,80],
};
// keys that share a cap with something else on this keyboard
const ALIAS:Record<string,string>={
 '1':'w','2':'e','3':'r','4':'s','5':'d','6':'f','7':'z','8':'x','9':'c','0':'zero',
 '#':'q','*':'a','+':'p',' ':'space','!':'$',Backspace:'del',Delete:'del',Enter:'enter',Alt:'alt'
};
const keyFor=(key:string,right=false)=>{
 if(key==='Shift')return right?'shiftr':'shiftl';
 if(ALIAS[key])return ALIAS[key];
 if(key.length!==1)return null; // arrows, Tab, Escape…
 return /[a-z$]/i.test(key)?key.toLowerCase():'sym';
};

const at=([x,y,w,h]:[number,number,number,number])=>({left:`${(x-w/2)/W*100}%`,top:`${(y-h/2)/H*100}%`,width:`${w/W*100}%`,height:`${h/H*100}%`});

/* Hit areas over the photo's keyboard: they light up and click as the visitor types. The back key works, and on the mail screen so does the green call key.
   The trackpad glows while the screen is being scrolled. */
export default function PhoneKeys({onBack,canSend}:{onBack:()=>void,canSend:boolean}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const timers=new Map<string,number>();
  const press=(name:string|null)=>{
   const el=name&&root.current?.querySelector<HTMLElement>(`[data-key="${name}"]`);
   if(!name||!el)return;
   keyClick();
   el.classList.add('is-down');
   clearTimeout(timers.get(name));
   timers.set(name,window.setTimeout(()=>el.classList.remove('is-down'),160));
  };
  let unnamed=false; // phone keyboards report no key name on keydown; read the typed text instead
  const down=(e:KeyboardEvent)=>{
   unnamed=e.key==='Unidentified'||e.key==='Process';
   if(e.key.startsWith('Arrow'))roll();
   else if(!unnamed&&!e.ctrlKey&&!e.metaKey)press(keyFor(e.key,e.location===2));
  };
  const typed=(e:Event)=>{
   if(!unnamed)return;
   const {inputType,data}=e as InputEvent;
   press(inputType?.startsWith('delete')?'del':inputType==='insertLineBreak'?'enter':data?keyFor(data.slice(-1)):null);
  };
  // scrolling is what the trackpad was for: it stays lit (no click) while the wheel or a finger is moving
  let rest=0;
  const roll=()=>{
   const pad=root.current?.querySelector('[data-key="pad"]');
   pad?.classList.add('is-rolling');
   clearTimeout(rest);
   rest=window.setTimeout(()=>pad?.classList.remove('is-rolling'),180);
  };
  addEventListener('wheel',roll,{passive:true});
  addEventListener('touchmove',roll,{passive:true});
  addEventListener('keydown',down);
  addEventListener('input',typed);
  return ()=>{removeEventListener('keydown',down);removeEventListener('input',typed);removeEventListener('wheel',roll);removeEventListener('touchmove',roll);clearTimeout(rest);timers.forEach(clearTimeout)};
 },[]);

 // submit the draft the same way the on-screen Send does; the browser points at whatever is still missing
 const send=()=>{keyClick();root.current?.closest('.phone')?.querySelector<HTMLFormElement>('form.mail')?.requestSubmit()};

 return <div ref={root} className="phone-keys">
  {Object.entries(KEYS).map(([name,box])=>name==='back'
   ?<button type="button" key={name} className="phone-key phone-key--back" style={at(box)} onClick={onBack} aria-label="Back" title="Back"/>
   :name==='call'&&canSend
   ?<button type="button" key={name} className="phone-key phone-key--call" style={at(box)} onClick={send} aria-label="Send" title="Send"/>
   :<span key={name} className="phone-key" data-key={name} style={at(box)} aria-hidden="true"/>)}
 </div>;
}
