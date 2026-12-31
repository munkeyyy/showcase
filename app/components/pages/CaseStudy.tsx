"use client";
import {useEffect,useRef,useState} from 'react';
import {createLenis} from '../../lib/lenis';
import {projects} from '../../data/content';
import {sketchRoundRect} from '../../lib/sketch';

/* One project's own page: a paper sheet on the desk. Opened from a Work slide; Back / Esc return to Work.
   Everything shown comes from data/content.ts (`did` = what I did, `gallery` = extra screenshots). */
export default function CaseStudy({index,setIndex,onBack,embedded}:{index:number,setIndex:(i:number)=>void,onBack:()=>void,embedded?:boolean}){
 const p=projects[index],body=useRef<HTMLDivElement>(null),content=useRef<HTMLDivElement>(null),n=projects.length;
 const prev=projects[(index-1+n)%n],next=projects[(index+1)%n];
 useEffect(()=>{body.current?.scrollTo({top:0});body.current?.focus({preventScroll:true})},[index]);
 // on the laptop screen the sheet scrolls smoothly (Lenis, like the rest of the site), from anywhere over the laptop
 useEffect(()=>{
  if(!embedded)return;
  const {lenis,destroy}=createLenis({wrapper:body.current!,content:content.current!,lerp:.09,syncTouch:true,touchMultiplier:1.4});
  const laptop=body.current!.closest<HTMLElement>('.laptop');
  const forward=(e:WheelEvent)=>{
   if(body.current!.contains(e.target as Node)||e.ctrlKey)return;
   e.preventDefault();
   lenis.scrollTo(lenis.scroll+e.deltaY,{lerp:.09});
  };
  laptop?.addEventListener('wheel',forward,{passive:false});
  return ()=>{laptop?.removeEventListener('wheel',forward);destroy()};
 },[embedded]);
 return <article className={embedded?'case case--in':'case scene-in'} key={index} aria-labelledby="case-title">
  {!embedded&&<SketchFrame/>}
  <div className="case-body" ref={body} tabIndex={-1}><div ref={content}>
   <button type="button" className="case-back" onClick={onBack}>← All work</button>
   <p className="case-tag">{p.tag}</p>
   <h1 id="case-title">{p.title}</h1>
   <p className="case-desc">{p.desc}</p>

   <SketchShot src={p.shot??p.img} alt={`${p.title} screenshot`}/>

   <div className="case-cols">
    <section>
     <h2>What I did</h2>
     <ul className="case-did">{p.did.map(d=><li key={d}>{d}</li>)}</ul>
    </section>
    <aside>
     <h2>Stack</h2>
     <ul className="case-chips">{p.stack.split(', ').map(s=><li key={s}>{s}</li>)}</ul>
     {p.live&&<a className="case-live" href={p.url??`https://${p.live}`} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>
      <span>{p.live}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
     </a>}
    </aside>
   </div>

   {!!p.gallery?.length&&<section className="case-gallery">
    <h2>More from this project</h2>
    {p.gallery.map((src,i)=><img key={src} src={src} alt={`${p.title} screenshot ${i+2}`} loading="lazy"/>)}
   </section>}

   {n>1&&<nav className="case-pager" aria-label="Other projects">
    <button type="button" onClick={()=>setIndex((index-1+n)%n)}><small>← Previous</small>{prev.title}</button>
    <button type="button" onClick={()=>setIndex((index+1)%n)}><small>Next →</small>{next.title}</button>
   </nav>}
  </div></div>
 </article>;
}

// the sheet's pen outline, redrawn at the sheet's real pixel size so the wobble never stretches
function SketchFrame(){
 const svg=useRef<SVGSVGElement>(null),[[w,h],setSize]=useState([0,0]);
 useEffect(()=>{
  const sheet=svg.current!.parentElement!;
  const ro=new ResizeObserver(()=>setSize([sheet.offsetWidth,sheet.offsetHeight]));
  ro.observe(sheet);
  return ()=>ro.disconnect();
 },[]);
 const draw=(seed:number)=>sketchRoundRect(w,h,w<600?20:26,{amp:3.2,seed});
 const d=w?draw(5):'';
 return <svg ref={svg} className="case-frame" aria-hidden="true">
  {w>0&&<><path className="case-frame-shadow" d={d}/><path className="case-frame-sheet" d={d}/><path className="case-frame-retrace" d={draw(23)}/></>}
 </svg>;
}

// the screenshot, cut to the same wobbly outline that is inked over it
function SketchShot({src,alt}:{src:string,alt:string}){
 const box=useRef<HTMLDivElement>(null),[[w,h],setSize]=useState([0,0]);
 useEffect(()=>{
  const el=box.current!;
  const ro=new ResizeObserver(()=>setSize([el.offsetWidth,el.offsetHeight]));
  ro.observe(el);
  return ()=>ro.disconnect();
 },[]);
 const draw=(seed:number)=>sketchRoundRect(w,h,16,{amp:2.6,seed});
 const ready=w>0&&h>32,d=ready?draw(8):''; // no outline until the image has given the box its height
 return <div className="case-shot" ref={box}>
  <img src={src} alt={alt} style={ready?{clipPath:`path('${d}')`}:undefined}/>
  {ready&&<svg className="case-frame" aria-hidden="true"><path className="case-shot-line" d={d}/><path className="case-frame-retrace" d={draw(31)}/></svg>}
 </div>;
}
