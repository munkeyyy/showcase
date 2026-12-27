"use client";
import {useEffect,useRef,useState} from 'react';
import {projects} from '../../data/content';
import {sketchRoundRect} from '../../lib/sketch';

/* One project's own page: a paper sheet on the desk. Opened from a Work slide; Back / Esc return to Work.
   Everything shown comes from data/content.ts (`did` = what I did, `gallery` = extra screenshots). */
export default function CaseStudy({index,setIndex,onBack}:{index:number,setIndex:(i:number)=>void,onBack:()=>void}){
 const p=projects[index],body=useRef<HTMLDivElement>(null),n=projects.length;
 const prev=projects[(index-1+n)%n],next=projects[(index+1)%n];
 useEffect(()=>{body.current?.scrollTo({top:0});body.current?.focus({preventScroll:true})},[index]);
 return <article className="case scene-in" key={index} aria-labelledby="case-title">
  <SketchFrame/>
  <div className="case-body" ref={body} tabIndex={-1}>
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
     {p.live&&<a className="case-live" href={p.url??`https://${p.live}`} target="_blank" rel="noreferrer">Visit {p.live} ↗</a>}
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
  </div>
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
