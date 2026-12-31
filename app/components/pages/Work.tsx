"use client";
import {useEffect,useRef,type MutableRefObject} from 'react';
import gsap from 'gsap';
import {Observer} from 'gsap/Observer';
import {useGSAP} from '@gsap/react';
import {projects,type Project} from '../../data/content';
import CaseStudy from './CaseStudy';
import {asset} from '../../lib/asset';

if(typeof window!=='undefined')gsap.registerPlugin(Observer);

const STEP_MS=950; // one wheel gesture = one project
const DESK_TURN=0; // the laptop slides in and out without turning

/*
 Where the desk laptop is, as a transform of the big laptop: offset between centres, size ratio and angle.
 Without `edge` it reads the live matrix, so entering Work flies from wherever the desk laptop is right now
 (at rest, or pushed to the right on Process). With `edge` it measures where the laptop WILL be in that layout.
*/
function deskPose(big:HTMLElement,edge?:string){
 const desk=document.querySelector<HTMLElement>('.obj-laptop');
 if(!desk||!desk.offsetParent)return null;
 let t:string;
 if(edge){
  desk.style.transition='none';desk.style.transform=edge;t=getComputedStyle(desk).transform;
 }else t=getComputedStyle(desk).transform;
 const m=t==='none'?new DOMMatrix():new DOMMatrix(t),d=desk.getBoundingClientRect(),b=big.getBoundingClientRect();
 const k=Math.hypot(m.a,m.b),rot=Math.atan2(m.b,m.a)*180/Math.PI;
 if(edge){desk.style.transform='';getComputedStyle(desk).transform;desk.style.transition=''}
 // the bounding box of a rotated image is a bit larger than the image: use the layout size for the scale
 return {
  x:d.left+d.width/2-(b.left+b.width/2),
  y:d.top+d.height/2-(b.top+b.height/2),
  scale:k*desk.offsetWidth/big.offsetWidth,
  rotation:DESK_TURN+rot
 };
}

// index/setIndex live in the page so Back from a project's own page returns to the same slide.
// exitRef lets the page play the laptop's flight back onto the desk before this unmounts; it reports the duration (ms).
export default function Work({index,setIndex,onOpen,onClose,open,exitRef}:{index:number,setIndex:React.Dispatch<React.SetStateAction<number>>,onOpen:()=>void,onClose:()=>void,open:boolean,exitRef:MutableRefObject<((to?:string)=>number)|null>}){
 const root=useRef<HTMLDivElement>(null),track=useRef<HTMLDivElement>(null),first=useRef(true);
 const p=projects[index];

 // the desk laptop is picked up and opened in the middle; the screen wakes up on landing
 useGSAP(()=>{
  const lap=root.current!.querySelector<HTMLElement>('.laptop')!,screen=lap.querySelector<HTMLElement>('.laptop-screen')!;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const from=reduce?null:deskPose(lap);
  if(from){
   gsap.set(screen,{opacity:0});
   gsap.timeline()
    .fromTo(lap,from,{x:0,y:0,scale:1,rotation:0,duration:.72,ease:'power3.out'})
    .to(screen,{opacity:1,duration:.4,ease:'power1.out'},'-=.15');
  }else gsap.from(lap,{opacity:0,duration:.35});
  exitRef.current=(dest)=>{
   // Process pushes the desk laptop to the right: land there, and keep it there so nothing jumps
   const desk=document.querySelector<HTMLElement>('.obj-laptop');
   const edge=dest==='process'&&desk?getComputedStyle(desk).getPropertyValue('--edge').trim():'';
   const to=reduce?null:deskPose(lap,edge||undefined),tl=gsap.timeline();
   if(edge&&desk){
    desk.style.transition='none';desk.style.transform=edge;
    setTimeout(()=>{desk.style.transform='';desk.style.transition=''},Math.round(tl.duration()*1000)+900);
   }
   tl.to(screen,{opacity:0,duration:.16,ease:'none'});
   if(to)tl.to(lap,{...to,duration:.5,ease:'power2.in'});
   else tl.to(lap,{opacity:0,duration:.25});
   return Math.round(tl.duration()*1000);
  };
  return ()=>{exitRef.current=null};
 },{scope:root});

 // wheel / swipe / arrow keys move one project per gesture, wrapping at both ends
 useEffect(()=>{
  if(open)return; // the case study scrolls inside the screen instead
  let locked=false;
  const step=(d:number)=>{if(locked)return;locked=true;setIndex(i=>(i+d+projects.length)%projects.length);setTimeout(()=>locked=false,STEP_MS)};
  // wheelSpeed -1 makes "scroll down" and "swipe up" both fire onUp → next
  const obs=Observer.create({target:window,type:'wheel,touch',wheelSpeed:-1,tolerance:12,onUp:()=>step(1),onDown:()=>step(-1)});
  const keys=(e:KeyboardEvent)=>{
   if(['ArrowDown','ArrowRight','PageDown'].includes(e.key)){e.preventDefault();step(1)}
   if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();step(-1)}
  };
  addEventListener('keydown',keys);
  return ()=>{obs.kill();removeEventListener('keydown',keys)};
 },[open]);

 // next project slides up inside the laptop screen
 useEffect(()=>{
  if(first.current){first.current=false;return}
  const t=gsap.to(track.current,{yPercent:-100*index,duration:.9,ease:'power3.inOut'});
  return ()=>{t.progress(1).kill()};
 },[index]);

 return <div className="work" ref={root}>
  <div className="laptop">
   <img className="laptop-img" src={asset('/assets/desk/laptop.webp')} alt="" draggable={false}/>
   <div className={open?'laptop-screen':'laptop-screen is-link'} {...(open?{}:{role:'button',tabIndex:0,'aria-label':`Open ${p.title} case study`,onClick:onOpen,onKeyDown:(e:React.KeyboardEvent)=>{if(e.key==='Enter'){e.preventDefault();onOpen()}}})}>
    {!open&&<Info p={p} key={'m'+index} onOpen={onOpen}/>}
    {open&&<CaseStudy index={index} setIndex={setIndex} onBack={onClose} embedded/>}
    <div className="work-track" ref={track} hidden={open}>
     {projects.map((q,i)=><div className="work-slide" key={q.title} aria-hidden={i!==index}>
      {q.video
       ?<video src={q.video} poster={q.img} muted loop autoPlay playsInline/>
       :<img src={q.img} alt={i===index?`${q.title} screenshot`:''}/>}
     </div>)}
    </div>
   </div>
  </div>
  <p className="sr-only" aria-live="polite">{p.title}: {p.desc}</p>
 </div>;
}

function Info({p,onOpen}:{p:Project,onOpen:()=>void}){
 return <div className="work-info">
  <div className="work-info-text">
   <strong>{p.title}</strong><span>{p.desc}</span>
   <small>{[p.tag,`Stack: ${p.stack}`].join('  ✶  ')}</small>
  </div>
  <button type="button" className="work-more" onClick={onOpen}>Read the case study →</button>
 </div>;
}
