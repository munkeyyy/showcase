import {asset} from '../lib/asset';
/* Site copy and links. Everything a visitor reads lives here. */

export const owner={
 name:'Rohit',
 email:'r2256308@gmail.com',
 socials:[{label:'LinkedIn',href:'#'},{label:'GitHub',href:'#'},{label:'Instagram',href:'#'}]
};

/*
 Work slides. `media` is shown inside the hand-drawn frame: an image, or a muted looping video
 (set `video` — e.g. a screen recording of the site — and keep `img` as its poster).
 `url` turns on "Click to open project"; `live` adds a "Live:" link.
*/
export type Project={title:string,desc:string,tag:string,stack:string,img:string,video?:string,url?:string,live?:string};
export const projects:Project[]=[
 {title:'ACP CRM',desc:'CRM & investor portal for a wealth-management firm.',tag:'Fintech',stack:'NestJS, PostgreSQL, React, DocuSign, Onfido',img:asset('/assets/proj-acp-crm.png')},
 {title:'ACG Inventory',desc:'Lot-level inventory & warehouse operations.',tag:'Operations',stack:'NestJS, TypeORM, React, Amazon SP-API',img:asset('/assets/proj-marketplace.png')},
 {title:'Majesca',desc:'Jewelry store synced to four marketplaces.',tag:'E-commerce',stack:'NestJS, Sequelize, Next.js, Amazon SP-API',img:asset('/assets/proj-marketplace.png')},
 {title:'AI Voice Receptionist',desc:'Real-time voice booking for dental clinics.',tag:'AI product',stack:'NestJS, Twilio, Vapi.ai, OpenAI, Whisper',img:asset('/assets/proj-ar.png')},
 {title:'Tally Mobile App',desc:'Role-based mobile access to Tally accounts.',tag:'Mobile, pre-launch',stack:'React Native, TypeScript, Firebase',img:asset('/assets/proj-docs.png')},
 {title:'EBK Finance',desc:'Jewelry loan app with EMI payments.',tag:'Mobile',stack:'React Native, Expo, Razorpay, Odoo',img:asset('/assets/proj-ar.png')},
 {title:'Kodiak Leather',desc:'Redesigned product pages for a leather goods brand.',tag:'Commerce',stack:'Shopify Liquid, OS 2.0, JavaScript',img:asset('/assets/proj-kodiak.png'),live:'kodiakleather.com',url:'https://kodiakleather.com'},
 {title:'BombTech Golf',desc:'Custom sections for a D2C golf club store.',tag:'Commerce',stack:'Shopify Liquid, OS 2.0, JavaScript',img:asset('/assets/proj-bombtech.png'),live:'bombtechgolf.com',url:'https://bombtechgolf.com'},
 {title:'Dialable',desc:'Service discovery with search and filters.',tag:'Web app',stack:'Next.js, Tailwind, Ant Design',img:asset('/assets/proj-dialable.png'),live:'dialable-revamp.vercel.app',url:'https://dialable-revamp.vercel.app'}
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
 {kind:'photo',alt:'Rohit at his desk'},
 {kind:'text',text:'I like products that feel considered — not polished for the sake of looking polished, but clear, fast and a little bit human.'},
 {kind:'text',text:'I work across frontend, backend, commerce, APIs, automation and cloud infrastructure. I care about the invisible parts as much as the visible ones.'},
 {kind:'field',label:'Usually working with',text:''},
 {kind:'tags',items:['Next.js','TypeScript','NestJS','Shopify','AWS']}
];

/* Contact form options (the form sends a pre-filled email to owner.email). */
export const budgets=['Not sure yet','< $1k','$1k – $3k','$3k – $6k','$6k+'];
