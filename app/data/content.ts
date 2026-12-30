import {asset} from '../lib/asset';
/* Site copy and links. Everything a visitor reads lives here. */

export const owner={
 name:'Rohit',
 email:'r2256308@gmail.com',
 socials:[{label:'LinkedIn',href:'#'},{label:'GitHub',href:'#'},{label:'Instagram',href:'#'}]
};

/* The home headline: `before` + one of `words` (swapped as the visitor scrolls) + `after`.
   Keep exactly three words: the scroll animation (hooks/useDeskArrangements.ts) is built around three. */
export const hero={
 before:`Hi, I'm ${owner.name} and I`,
 words:['craft','build','ship'] as [string,string,string],
 after:'slick websites :)'
};

/*
 Work slides. `media` is shown inside the hand-drawn frame: an image, or a muted looping video
 (set `video` — e.g. a screen recording of the site — and keep `img` as its poster).
 `url` turns on "Click to open project"; `live` adds a "Live:" link.
*/
export type Project={title:string,desc:string,tag:string,stack:string,img:string,video?:string,url?:string,live?:string,
 shot?:string,     // full-size screenshot for the project's own page (falls back to `img`, which is shaped for the Work frame)
 did:string[],     // "What I did" bullets on the project's own page
 gallery?:string[] // extra screenshots / photos shown under the details (add as many as you like)
};
// url-safe id used for deep links (/#acp-crm)
export const slugOf=(p:Project)=>p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const projects:Project[]=[
 {title:'Dialable',shot:asset('/assets/shot-dialable.webp'),desc:'Service discovery with search and filters.',tag:'Web app',stack:'Next.js, Tailwind, Ant Design',img:asset('/assets/proj-dialable.webp'),live:'dialable-revamp.vercel.app',url:'https://dialable-revamp.vercel.app',did:['Built a responsive service-discovery platform with advanced search, custom filters, accessible user flows and cart functionality across desktop and mobile.','Worked with the client to clarify requirements, take feedback, test and debug UI issues, and manage delivery on the contract.']},
 {title:'Animated Portfolio',shot:asset('/assets/shot-portfolio.webp'),desc:'Motion-rich portfolio site for a web developer.',tag:'Portfolio site',stack:'React, Vite, Tailwind CSS, GSAP, Matter.js, WebGL',img:asset('/assets/proj-portfolio.webp'),live:'munkeyyy.github.io/portfolio',url:'https://munkeyyy.github.io/portfolio/',did:['Built an animated portfolio with a loading screen, smooth scrolling, split-letter headings, image wipes and staggered reveals.','Added physics-driven letters that fall and pile up when touched, and a WebGL fluid effect that bends the project list on hover.','Made card-style page transitions and parallax project pages, with most motion reduced for visitors who prefer reduced motion.']}
];

export const steps:[string,string][]=[
 ['Getting to know you','I ask a lot of questions because I want the product to feel tailored to the real problem, not like a template with your logo dropped on top.'],
 ['Designing the system','I map the information, states and interactions first, then decide what belongs in the frontend, backend and infrastructure.'],
 ['Building the site','I build with custom code, adding motion and interaction only where it makes the experience clearer or more memorable.'],
 ['Handover & going live','Deployment, analytics, performance checks, documentation and a clean handoff so the project is easy to keep evolving.'],
 ['After launch','I stay available for fixes, iteration and the next version once real usage starts producing useful feedback.']
];

/* About = a note open on the phone. `photo` blocks render as a picture (or a placeholder until you add one). */
export type NoteBlock={kind:'field',label:string,text:string}|{kind:'text',text:string}|{kind:'photo',src?:string,alt:string}|{kind:'tags',items:string[]};
export const aboutNote:NoteBlock[]=[
 {kind:'field',label:'Name',text:'Rohit'},
 {kind:'field',label:'Job',text:'Full-stack developer, designing and building products from scratch'},
 {kind:'photo',src:asset('/assets/about-photo.jpg'),alt:'Rohit grinning with his chin resting on his fists'},
 {kind:'text',text:'I like products that feel considered — not polished for the sake of looking polished, but clear, fast and a little bit human.'},
 {kind:'text',text:'I work across frontend, backend, commerce, APIs, automation and cloud infrastructure. I care about the invisible parts as much as the visible ones.'},
 {kind:'field',label:'Usually working with',text:''},
 {kind:'tags',items:['Next.js','TypeScript','NestJS','Shopify','AWS']},
 {kind:'field',label:'Away from the screen',text:''},
 {kind:'text',text:'I sketch and take photos. Both keep me looking closely at small details, which is a big part of what makes a product feel considered.'},
 {kind:'tags',items:['Sketching','Photography']}
];

/* Contact form options (the form sends a pre-filled email to owner.email). */
export const budgets=['Not sure yet','< $1k','$1k – $3k','$3k – $6k','$6k+'];
