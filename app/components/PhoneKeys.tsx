"use client";
import {useEffect,useRef} from 'react';
import {keyClick,warmKeyClick} from '../lib/keyClick';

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

// what a key types after `alt` (the second symbol printed on the cap); sym gives @ on its own and . after alt
const ALT_CHAR:Record<string,string>={q:'#',w:'1',e:'2',r:'3',t:'(',y:')',a:'*',s:'4',d:'5',f:'6',z:'7',x:'8',c:'9',zero:'0',p:'+','$':'!',sym:'.',space:','};
type Field=HTMLInputElement|HTMLTextAreaElement;

// React ignores a plain `el.value=…`, so go through the native setter and fire an input event, as typing would
function setValue(el:Field,v:string){
 Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value')!.set!.call(el,v);
 el.dispatchEvent(new Event('input',{bubbles:true}));
}
// the text field a tap on a key goes to: the focused one on this phone, else the first one on the mail screen
function fieldOf(phone:Element|null|undefined):Field|null{
 if(!phone)return null;
 const a=document.activeElement;
 if((a instanceof HTMLInputElement||a instanceof HTMLTextAreaElement)&&phone.contains(a))return a;
 const f=phone.querySelector<Field>('form.mail input,form.mail textarea');
 f?.focus({preventScroll:true});
 return f;
}
// email inputs expose no cursor position, so for those the text is added / removed at the end
function insert(el:Field,text:string){
 const a=el.selectionStart,b=el.selectionEnd;
 if(a==null||b==null){setValue(el,el.value+text);return}
 setValue(el,el.value.slice(0,a)+text+el.value.slice(b));el.setSelectionRange(a+text.length,a+text.length);
}
function erase(el:Field){
 const a=el.selectionStart,b=el.selectionEnd;
 if(a==null||b==null){setValue(el,el.value.slice(0,-1));return}
 const from=a===b?Math.max(0,a-1):a;
 setValue(el,el.value.slice(0,from)+el.value.slice(b));el.setSelectionRange(from,from);
}
function enter(el:Field){
 if(el instanceof HTMLTextAreaElement){insert(el,'\n');return}
 const all=[...(el.form?.querySelectorAll<Field>('input,textarea')??[])];
 all[all.indexOf(el)+1]?.focus(); // Enter in a one-line field moves on to the next one
}

/* Hit areas over the photo's keyboard: they light up and click as the visitor types. The back key works, and on the mail screen so does the green call key.
   The trackpad glows while the screen is being scrolled. */
export default function PhoneKeys({onBack,canSend}:{onBack:()=>void,canSend:boolean}){
 const root=useRef<HTMLDivElement>(null),timers=useRef(new Map<string,number>());
 const latch=useRef({shift:false,alt:false});
 const press=(name:string|null)=>{
  const el=name&&root.current?.querySelector<HTMLElement>(`[data-key="${name}"]`);
  if(!name||!el)return;
  keyClick();
  el.classList.add('is-down');
  clearTimeout(timers.current.get(name));
  timers.current.set(name,window.setTimeout(()=>el.classList.remove('is-down'),160));
 };
 // a click or tap on a key of the photo: light it up, click, and type it into the mail form
 const tap=(name:string)=>{
  press(name);
  const l=latch.current,mark=(k:'shift'|'alt',on:boolean)=>{
   l[k]=on;
   root.current?.querySelectorAll(k==='shift'?'[data-key^="shift"]':'[data-key="alt"]').forEach(e=>e.classList.toggle('is-latched',on));
  };
  if(name==='shiftl'||name==='shiftr'){mark('shift',!l.shift);return}
  if(name==='alt'){mark('alt',!l.alt);return}
  const el=fieldOf(root.current?.closest('.phone'));
  if(!el)return;
  if(name==='del'){erase(el);return}
  if(name==='enter'){enter(el);return}
  const ch=l.alt&&ALT_CHAR[name]?ALT_CHAR[name]
   :name==='space'?' ':name==='sym'?'@':name==='zero'?'0':name==='$'?'$'
   :/^[a-z]$/.test(name)?(l.shift?name.toUpperCase():name):'';
  if(!ch)return;
  mark('shift',false);mark('alt',false);
  insert(el,ch);
 };
 useEffect(()=>{
  warmKeyClick();
  const timersMap=timers.current;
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
  // the black trackpad button scrolls the screen: roll the wheel over it, or drag it with a mouse / finger.
  // The wheel is re-sent from the pad, so it scrolls the About note the same way as a wheel over the phone (About.tsx).
  const pad=root.current?.querySelector<HTMLElement>('[data-key="pad"]'),phone=root.current?.closest<HTMLElement>('.phone');
  let lastY:number|null=null;
  const padDown=(e:PointerEvent)=>{lastY=e.clientY;pad!.setPointerCapture(e.pointerId);pad!.classList.add('is-down');keyClick()};
  const padMove=(e:PointerEvent)=>{
   if(lastY==null)return;
   const dy=lastY-e.clientY;lastY=e.clientY; // drag up = read further down
   if(dy)pad!.dispatchEvent(new WheelEvent('wheel',{deltaY:dy*1.6,bubbles:true,cancelable:true}));
  };
  const padUp=()=>{lastY=null;pad?.classList.remove('is-down')};
  // the mail screen has no scrolling note: a wheel over the bezel / pad scrolls the message box instead
  const mailWheel=(e:WheelEvent)=>{
   if(phone?.querySelector('.notes-body')||(e.target as Element).closest('.phone-screen'))return;
   const ta=phone?.querySelector('textarea');
   if(ta&&ta.scrollHeight>ta.clientHeight){e.preventDefault();ta.scrollTop+=e.deltaY}
  };
  pad?.addEventListener('pointerdown',padDown);pad?.addEventListener('pointermove',padMove);
  pad?.addEventListener('pointerup',padUp);pad?.addEventListener('pointercancel',padUp);
  phone?.addEventListener('wheel',mailWheel,{passive:false});
  addEventListener('wheel',roll,{passive:true});
  addEventListener('touchmove',roll,{passive:true});
  addEventListener('keydown',down);
  addEventListener('input',typed);
  return ()=>{removeEventListener('keydown',down);removeEventListener('input',typed);removeEventListener('wheel',roll);removeEventListener('touchmove',roll);clearTimeout(rest);timersMap.forEach(clearTimeout);
   pad?.removeEventListener('pointerdown',padDown);pad?.removeEventListener('pointermove',padMove);
   pad?.removeEventListener('pointerup',padUp);pad?.removeEventListener('pointercancel',padUp);
   phone?.removeEventListener('wheel',mailWheel)};
 },[]);

 // submit the draft the same way the on-screen Send does; the browser points at whatever is still missing
 const send=()=>{keyClick();root.current?.closest('.phone')?.querySelector<HTMLFormElement>('form.mail')?.requestSubmit()};

 return <div ref={root} className="phone-keys">
  {Object.entries(KEYS).map(([name,box])=>name==='back'
   ?<button type="button" key={name} className="phone-key phone-key--back" style={at(box)} onClick={onBack} aria-label="Back" title="Back"/>
   :name==='call'&&canSend
   ?<button type="button" key={name} className="phone-key phone-key--call" style={at(box)} onClick={send} aria-label="Send" title="Send"/>
   :<span key={name} className="phone-key" data-key={name} style={at(box)} aria-hidden="true"
      onMouseDown={e=>e.preventDefault()} /* keep the cursor in the field */ onPointerDown={name==='pad'?undefined:()=>tap(name)}/>)}
 </div>;
}
