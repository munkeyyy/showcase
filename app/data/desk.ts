import {asset} from '../lib/asset';
/*
 Every desk object in one place. <DeskObject> renders these; the home scroll animation reads `B`/`C`.

 pos     resting position + width (any CSS lengths). Use left|right and top|bottom.
 mobile  overrides at <=620px, or 'hidden' to drop the piece on small phones.
 edge    transform used on the Work and Process pages, where the desk is pushed out to the edges.
 z       stacking order (matters when pieces pile up on the home page).
 B / C   home-page arrangements: [centre x in vw, centre y in vh, rotation in deg relative to rest].
         B = tools tidied into a pile ("design"), C = workstation in the middle ("build").
         Rotations include full turns on purpose: pieces spin as they travel.
*/
export type Pose=[number,number,number];
export type DeskPos={left?:string,right?:string,top?:string,bottom?:string,width:string};
export type DeskItem={
 id:string,src:string,z:number,
 pos:DeskPos,mobile?:Partial<DeskPos>|'hidden',
 edge:string,
 B:Pose,C:Pose
};

export const deskItems:DeskItem[]=[
 {id:'sketchbook',src:asset('/assets/desk/sketchbook.webp'),z:0,
  pos:{left:'4vw',top:'6vh',width:'15vw'},mobile:{width:'34vw'},
  edge:'translate(-5vw,-11vh) rotate(-7deg)',B:[56.4,52.2,350],C:[83.4,-6.9,20]},
 {id:'pen',src:asset('/assets/desk/pen.webp'),z:9,
  pos:{left:'20vw',top:'4vh',width:'6.4vw'},mobile:{left:'36vw',width:'13vw'},
  edge:'translate(-4vw,-14vh)',B:[51.6,46.4,-361],C:[98.6,-5.9,-28]},
 {id:'phoneObj',src:asset('/assets/desk/phone.webp'),z:1,
  pos:{left:'31.4vw',top:'12vh',width:'6.4vw'},mobile:{left:'52vw',width:'14vw'},
  edge:'translate(-4vw,-18vh)',B:[101,98.6,160],C:[33,48.4,-182]},
 {id:'headphones',src:asset('/assets/desk/headphones.webp'),z:1,
  pos:{left:'49vw',top:'6vh',width:'11.5vw'},mobile:'hidden',
  edge:'translate(-4vw,-13vh)',B:[42.3,48.7,-69],C:[19.1,-5.8,16]},
 {id:'ticket',src:asset('/assets/desk/ticket.webp'),z:1,
  pos:{left:'67vw',top:'18vh',width:'12vw'},mobile:{left:'auto',right:'5vw',width:'25vw'},
  edge:'translate(3vw,-12vh)',B:[-.2,97,-191],C:[72.6,49.6,-107]},
 {id:'cable',src:asset('/assets/desk/cable.webp'),z:6,
  pos:{right:'4vw',top:'17vh',width:'8.6vw'},mobile:'hidden',
  edge:'translate(6vw,-2vh)',B:[56.8,40.6,-230],C:[76.3,102.3,15]},
 {id:'tape',src:asset('/assets/desk/tape.webp'),z:8,
  pos:{left:'3.5vw',top:'41vh',width:'5.4vw'},mobile:{width:'13vw'},
  edge:'translate(-8vw,19vh)',B:[61.4,37.8,360],C:[66.7,-2.5,730]},
 {id:'usb',src:asset('/assets/desk/usb.webp'),z:6,
  pos:{left:'12vw',top:'40vh',width:'8.4vw'},mobile:{width:'19vw'},
  edge:'translate(-9vw,36vh)',B:[58.2,55.3,-331],C:[27,103.7,-380]},
 {id:'paint',src:asset('/assets/desk/paint.webp'),z:9,
  pos:{left:'24vw',top:'57vh',width:'7.4vw'},mobile:{width:'15vw'},
  edge:'translate(-4vw,33vh)',B:[47.5,42.2,-230],C:[50,105.2,-35]},
 {id:'board',src:asset('/assets/desk/board.webp'),z:4,
  pos:{left:'11.5vw',bottom:'7vh',width:'8vw'},mobile:{width:'15vw'},
  edge:'translate(-1vw,10vh)',B:[37.9,51.9,-306],C:[1.4,-5.4,-345]},
 {id:'camera',src:asset('/assets/desk/camera.webp'),z:2,
  pos:{right:'6vw',top:'55vh',width:'12vw'},mobile:{width:'24vw'},
  edge:'translate(6vw,30vh)',B:[42,50.2,310],C:[97.7,103.9,323]},
 {id:'note',src:asset('/assets/desk/note.webp'),z:7,
  pos:{left:'22.5vw',top:'34vh',width:'7.6vw'},mobile:'hidden',
  edge:'translate(5vw,-25vh)',B:[64,55.2,300],C:[33.2,.5,90]},
 {id:'laptop',src:asset('/assets/desk/laptop.webp'),z:1,
  pos:{left:'40vw',bottom:'2vh',width:'23vw'},mobile:{left:'39vw',width:'45vw'},
  edge:'translate(53vw,-37vh) rotate(4deg)',B:[102.1,6.1,6],C:[50,43.7,4]}
];
