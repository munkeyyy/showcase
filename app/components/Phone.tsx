"use client";
import {useEffect,useState,type ReactNode} from 'react';
import {asset} from '../lib/asset';
import PhoneKeys from './PhoneKeys';

const clock=()=>new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false});

/*
 The cut-out photo of a phone with a live screen laid over its display. About shows a note on it,
 Contact a mail draft. `children` is the app UI under the status bar.
*/
export default function Phone({label,onBack,canSend,children}:{label:string,onBack:()=>void,canSend:boolean,children:ReactNode}){
 const [time,setTime]=useState(clock);
 useEffect(()=>{const t=setInterval(()=>setTime(clock()),15000);return ()=>clearInterval(t)},[]);
 return <div className="phone">
  <img className="phone-shell" src={asset("/assets/desk/phone-frame.webp")} alt="" draggable={false}/>
  <PhoneKeys onBack={onBack} canSend={canSend}/>
  <div className="phone-screen" role="group" aria-label={label}>
   <div className="bb-status" aria-hidden="true">
    <b>{time}</b>
    <span className="bb-icons">
     <span className="bb-battery"><i/></span>
     <span>EDGE</span>
     <svg viewBox="0 0 17 11"><rect x="0" y="8" width="3" height="3"/><rect x="4.5" y="6" width="3" height="5"/><rect x="9" y="3" width="3" height="8"/><rect x="13.5" y="0" width="3" height="11"/></svg>
    </span>
   </div>
   {children}
  </div>
  {/* dark glass = screen off. Covers the app while the phone flies between the desk and the centre */}
  <div className="phone-glass" aria-hidden="true"/>
 </div>;
}
