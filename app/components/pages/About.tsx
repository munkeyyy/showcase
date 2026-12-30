"use client";
import {useEffect,useRef} from 'react';
import {createLenis} from '../../lib/lenis';
import {aboutNote} from '../../data/content';

const today=()=>new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

/* About screen: a note open on the phone (see PhonePage). The note scrolls inside the screen (wheel, trackpad or touch). */
export default function AboutScreen({onBack}:{onBack:()=>void}){
 // smooth, eased scrolling for the note (Lenis on the screen element, not the page)
 const body=useRef<HTMLDivElement>(null),content=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const {lenis,destroy}=createLenis({wrapper:body.current!,content:content.current!,lerp:.09,syncTouch:true,touchMultiplier:1.4});
  // the wheel scrolls the note from anywhere over the phone (bezel, status bar, toolbar), not only over the note itself
  const phone=body.current!.closest<HTMLElement>('.phone');
  const forward=(e:WheelEvent)=>{
   if(body.current!.contains(e.target as Node)||e.ctrlKey)return; // Lenis already handles wheels over the note; ctrl+wheel is browser zoom
   e.preventDefault();
   lenis.scrollTo(lenis.scroll+e.deltaY,{lerp:.09});
  };
  phone?.addEventListener('wheel',forward,{passive:false});
  return ()=>{phone?.removeEventListener('wheel',forward);destroy()};
 },[]);
 return <>
   <div className="bb-title"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2h12v16H4z"/><path d="M7 6h6M7 10h6M7 14h4"/></svg><h2>MemoPad: About me</h2></div>
   <div className="notes-body" tabIndex={0} ref={body}><div ref={content}>
    <p className="notes-date">{today()}</p>
    {aboutNote.map((b,i)=>{
     switch(b.kind){
      case 'field':return <p key={i} className="notes-field"><b>{b.label}:</b> {b.text}</p>;
      case 'text':return <p key={i}>{b.text}</p>;
      case 'tags':return <p key={i} className="notes-tags">{b.items.map(t=><span key={t}>{t}</span>)}</p>;
      case 'photo':return b.src
       ?<img key={i} className="notes-photo" src={b.src} alt={b.alt}/>
       :<div key={i} className="notes-photo notes-photo--empty" role="img" aria-label={b.alt}><span>RK</span></div>;
     }
    })}
   </div></div>
   <div className="bb-softkeys">
    <button type="button" onClick={onBack}>Back</button>
   </div>
 </>;
}
