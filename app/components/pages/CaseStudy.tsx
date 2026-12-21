"use client";
import {useEffect,useRef} from 'react';
import {projects} from '../../data/content';

/* One project's own page: a paper sheet on the desk. Opened from a Work slide; Back / Esc return to Work.
   Everything shown comes from data/content.ts (`did` = what I did, `gallery` = extra screenshots). */
export default function CaseStudy({index,setIndex,onBack}:{index:number,setIndex:(i:number)=>void,onBack:()=>void}){
 const p=projects[index],body=useRef<HTMLDivElement>(null),n=projects.length;
 const prev=projects[(index-1+n)%n],next=projects[(index+1)%n];
 useEffect(()=>{body.current?.scrollTo({top:0});body.current?.focus({preventScroll:true})},[index]);
 return <article className="case scene-in" key={index} aria-labelledby="case-title">
  <div className="case-body" ref={body} tabIndex={-1}>
   <button type="button" className="case-back" onClick={onBack}>← All work</button>
   <p className="case-tag">{p.tag}</p>
   <h1 id="case-title">{p.title}</h1>
   <p className="case-desc">{p.desc}</p>

   <div className="case-shot"><img src={p.shot??p.img} alt={`${p.title} screenshot`}/></div>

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

   <nav className="case-pager" aria-label="Other projects">
    <button type="button" onClick={()=>setIndex((index-1+n)%n)}><small>← Previous</small>{prev.title}</button>
    <button type="button" onClick={()=>setIndex((index+1)%n)}><small>Next →</small>{next.title}</button>
   </nav>
  </div>
 </article>;
}
