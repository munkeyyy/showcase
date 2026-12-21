"use client";
import { useEffect, useRef, useState } from 'react';
import DeskObject from './components/DeskObject';
import Preloader from './components/Preloader';
import Walker from './components/Walker';
import ClickBursts from './components/ClickBursts';
import Nav, { type View } from './components/Nav';
import Work from './components/pages/Work';
import CaseStudy from './components/pages/CaseStudy';
import Process from './components/pages/Process';
import PhonePage, { type PhoneView } from './components/pages/PhonePage';
import { asset } from './lib/asset';
import { deskItems } from './data/desk';
import { owner, projects, slugOf } from './data/content';
import { LOOP_PX, useDeskArrangements } from './hooks/useDeskArrangements';

const words = ['create', 'design', 'build'];
const isPhone = (v: View): v is PhoneView => v === 'about' || v === 'contact';

export default function Page() {
  const [view, setView] = useState<View>('home');
  const [workIndex, setWorkIndex] = useState(0); // which project the Work slider / case-study page is on
  const [transitioning, setTransitioning] = useState(false);
  const [ready, setReady] = useState(false); // preloader finishedx
  const [scrolled, setScrolled] = useState(false); // first home scroll: the walker heads back to his corners
  const canvas = useRef<HTMLElement>(null);
  const phoneExit = useRef<(() => number) | null>(null);
  useDeskArrangements(canvas, ready && view === 'home', () => setScrolled(true));
  const go = (v: View) => {
    if (v === view || transitioning) return;
    setTransitioning(true);
    // leaving the phone pages: the phone flies back onto the desk first (About↔Contact keeps it in place)
    const out = isPhone(view) && !isPhone(v) ? phoneExit.current?.() ?? 310 : 310;
    setTimeout(() => { setView(v); setTimeout(() => setTransitioning(false), 40) }, out);
  };
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === 'Escape') go(view === 'case' ? 'work' : 'home') }; addEventListener('keydown', h); return () => removeEventListener('keydown', h) }, [view, transitioning]);
  // deep link: /#acp-crm opens that project's page; the hash follows the page while it is open
  useEffect(() => {
    const i = projects.findIndex(p => slugOf(p) === location.hash.slice(1));
    if (i >= 0) { setWorkIndex(i); setView('case') }
  }, []);
  useEffect(() => {
    const hash = view === 'case' ? '#' + slugOf(projects[workIndex]) : '';
    if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
  }, [view, workIndex]);
  const home = () => go('home');
  return <>
    {/* home only: the document scrolls over this (Lenis); the canvas stays fixed and reads the position */}
    {view === 'home' && <div className="home-spacer" style={{ height: `calc(100vh + ${LOOP_PX}px)` }} aria-hidden="true" />}
    <main ref={canvas} className={`canvas view-${view}${transitioning ? ' leaving' : ''}${ready ? ' is-ready' : ''}`}>
      <div className="paper-noise" style={{ backgroundImage: `url(${asset("/assets/noise.webp")})` }} />
      <Nav view={view} go={go} />
      <div className="objects" aria-hidden="true">{deskItems.map((item, i) => <DeskObject key={item.id} order={i} {...item} />)}</div>
      <section className="stage">
        {view === 'home' && <Home />}
        {view === 'work' && <Work index={workIndex} setIndex={setWorkIndex} onOpen={() => go('case')} />}
        {view === 'case' && <CaseStudy index={workIndex} setIndex={setWorkIndex} onBack={() => go('work')} />}
        {view === 'process' && <Process />}
        {isPhone(view) && <PhonePage view={view} onBack={home} exitRef={phoneExit} />}
      </section>
      <Preloader onDone={() => setReady(true)} />
      <Walker say={!ready ? 'loading' : view === 'home' && !scrolled ? 'scroll' : ''} rest={scrolled} arrows={view !== 'work'} />
      <ClickBursts />
    </main>
  </>
}

function Home() { return <div className="homecopy"><span>Hey my name is {owner.name} and I </span><em className="ink">{words.map((w, i) => <span key={w} aria-hidden={i > 0 || undefined}>{w}</span>)}</em><span> cool websites :)</span></div> }
