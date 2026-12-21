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
export type Project={title:string,desc:string,tag:string,stack:string,img:string,video?:string,url?:string,live?:string,
 shot?:string,     // full-size screenshot for the project's own page (falls back to `img`, which is shaped for the Work frame)
 did:string[],     // "What I did" bullets on the project's own page
 gallery?:string[] // extra screenshots / photos shown under the details (add as many as you like)
};
// url-safe id used for deep links (/#acp-crm)
export const slugOf=(p:Project)=>p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const projects:Project[]=[
 {title:'ACP CRM',shot:asset('/assets/shot-acp-crm.webp'),desc:'CRM & investor portal for a wealth-management firm.',tag:'Fintech',stack:'NestJS, PostgreSQL, React, DocuSign, Onfido',img:asset('/assets/proj-acp-crm.webp'),did:['Built features for a CRM and investor portal for a Singapore wealth-management firm: onboarding and KYC, primary and secondary deals, investor allocations, fee calculations, fund reconciliation and approval workflows.','Integrated DocuSign embedded signing and Onfido identity verification.','Added Claude API document extraction, Aspire banking sync, SharePoint and Outlook automation, and a Salesforce data migration.']},
 {title:'ACG Inventory',desc:'Lot-level inventory & warehouse operations.',tag:'Operations',stack:'NestJS, TypeORM, React, Amazon SP-API',img:asset('/assets/proj-marketplace.webp'),did:['Built inventory workflows for receiving, stock tracking and warehouse operations, including lot-level QA states, FEFO allocation, lot splitting, stock movements and adjustments.','Connected Amazon FBA inventory sync and scheduled jobs for stock updates, expiry handling and operational reports.']},
 {title:'Majesca',desc:'Jewelry store synced to four marketplaces.',tag:'E-commerce',stack:'NestJS, Sequelize, Next.js, Amazon SP-API',img:asset('/assets/proj-marketplace.webp'),did:['Built a NestJS marketplace service that connects Amazon, Walmart, Google Merchant and Meta Catalog: catalogue transformation, listing and relisting, feed processing, scheduled sync and FBA reporting.','Integrated Veeqo order workflows and Shopify Shop Pay, and added marketplace attributes and inventory tracking.','Fixed production issues across the backend, admin and storefront.']},
 {title:'AI Voice Receptionist',desc:'Real-time voice booking for dental clinics.',tag:'AI product',stack:'NestJS, Twilio, Vapi.ai, OpenAI, Whisper',img:asset('/assets/proj-ar.webp'),did:['Built a real-time voice pipeline with Twilio Media Streams and WebSockets: speech-to-text, LLM processing and text-to-speech, with switchable Vapi.ai and in-house voice modes.','Added LLM function calling for availability checks, patient lookup, booking, rescheduling and cancelling, with provider schedules, blackout rules and Google Calendar sync.']},
 {title:'Tally Mobile App',desc:'Role-based mobile access to Tally accounts.',tag:'Mobile, pre-launch',stack:'React Native, TypeScript, Firebase',img:asset('/assets/proj-docs.webp'),did:['Designed the complete Android and iOS UI and user flows in Figma for a read-only, role-based app that gives access to Tally accounting data across 23 feature modules.','Built fingerprint sign-in with backend integration, role-based access control, and in-app PDF generation with WhatsApp sharing.','Finished and waiting to launch.']},
 {title:'EBK Finance',desc:'Jewelry loan app with EMI payments.',tag:'Mobile',stack:'React Native, Expo, Razorpay, Odoo',img:asset('/assets/proj-ar.webp'),did:['Built cross-platform Android and iOS loan flows: OTP login, loan applications, camera and gallery document uploads, repayment dashboards and loan details.','Integrated Razorpay EMI payments and recurring subscriptions, PDF receipts and Odoo-backed data.','Set up EAS Build and Update for releases and over-the-air updates.']},
 {title:'Kodiak Leather',shot:asset('/assets/shot-kodiak.webp'),desc:'Redesigned product pages for a leather goods brand.',tag:'Commerce',stack:'Shopify Liquid, OS 2.0, JavaScript',img:asset('/assets/proj-kodiak.webp'),live:'kodiakleather.com',url:'https://kodiakleather.com',did:['Redesigned product pages and built reusable Shopify Online Store 2.0 sections and blocks for live D2C stores: product galleries, variant swatches, product information and editable merchandising content.','Integrated reviews, bundles, upsells, complementary and recently viewed products, and pickup availability.','Fixed production issues affecting galleries, layouts and storefront UI.']},
 {title:'BombTech Golf',shot:asset('/assets/shot-bombtech.webp'),desc:'Custom sections for a D2C golf club store.',tag:'Commerce',stack:'Shopify Liquid, OS 2.0, JavaScript',img:asset('/assets/proj-bombtech.webp'),live:'bombtechgolf.com',url:'https://bombtechgolf.com',did:['Built reusable Shopify Online Store 2.0 sections and blocks for a live D2C store, with editable merchandising content the team can change without a developer.','Integrated reviews, bundles, upsells, complementary and recently viewed products, and pickup availability.','Fixed production issues affecting galleries, layouts and storefront UI.']},
 {title:'Dialable',shot:asset('/assets/shot-dialable.webp'),desc:'Service discovery with search and filters.',tag:'Web app',stack:'Next.js, Tailwind, Ant Design',img:asset('/assets/proj-dialable.webp'),live:'dialable-revamp.vercel.app',url:'https://dialable-revamp.vercel.app',did:['Built a responsive service-discovery platform with advanced search, custom filters, accessible user flows and cart functionality across desktop and mobile.','Worked with the client to clarify requirements, take feedback, test and debug UI issues, and manage delivery on the contract.']}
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
