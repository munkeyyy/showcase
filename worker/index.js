// Cloudflare Worker: handles POST /api/contact; every other request is served from the static export (out/).
// Sends the contact form to CONTACT_TO through Resend's HTTP API (set RESEND_API_KEY and CONTACT_TO as secrets on the Worker).
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// CORS: the GitHub Pages copy of the site posts here from another origin
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'};
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json',...cors}});

// The email Rohit receives. Table layout and inline styles only: mail clients ignore <style>, flexbox and web fonts.
const PAPER='#f2efdf',INK='#1f201c',ACCENT='#d9822b',MUTED='#77736a';
const row=(label,value)=>`<tr><td style="padding:10px 0;border-top:1px solid #d9d3bd;font:600 11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${MUTED};width:110px">${label}</td><td style="padding:10px 0;border-top:1px solid #d9d3bd;font:15px Arial,sans-serif;color:${INK}">${value}</td></tr>`;
function template({from,message,budget,deadline}){
 const reply=`mailto:${encodeURIComponent(from)}?subject=${encodeURIComponent('Re: your project enquiry')}`;
 const html=`<!doctype html><html><body style="margin:0;padding:0;background:${PAPER}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};padding:32px 12px"><tr><td align="center">
 <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#fbf9ef;border:2px solid ${INK};border-radius:18px">
  <tr><td style="padding:28px 32px 8px">
   <div style="font:600 11px Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:${ACCENT}">New message from your portfolio</div>
   <h1 style="margin:8px 0 0;font:700 26px Georgia,'Times New Roman',serif;color:${INK}">Someone wants to work with you :)</h1>
  </td></tr>
  <tr><td style="padding:16px 32px 0">
   <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${row('From',`<a href="mailto:${esc(from)}" style="color:${INK}">${esc(from)}</a>`)}
    ${row('Budget',esc(budget))}
    ${row('Deadline',esc(deadline))}
   </table>
  </td></tr>
  <tr><td style="padding:20px 32px 0">
   <div style="font:600 11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${MUTED};padding-bottom:8px">Message</div>
   <div style="background:${PAPER};border-radius:12px;padding:16px 18px;font:15px/1.6 Arial,sans-serif;color:${INK};white-space:pre-wrap">${esc(message)}</div>
  </td></tr>
  <tr><td style="padding:24px 32px 32px">
   <a href="${reply}" style="display:inline-block;background:${INK};color:${PAPER};font:600 14px Arial,sans-serif;text-decoration:none;padding:12px 22px;border-radius:999px">Reply to ${esc(from)}</a>
  </td></tr>
 </table>
 <div style="font:12px Arial,sans-serif;color:${MUTED};padding-top:14px">Sent from the contact form on your portfolio. Hit reply to answer the visitor directly.</div>
</td></tr></table></body></html>`;
 const text=`New message from your portfolio\n\nFrom: ${from}\nBudget: ${budget}\nDeadline: ${deadline}\n\n${message}\n\nReply to: ${from}`;
 return {html,text};
}

async function contact(request,env){
 if(!env.RESEND_API_KEY||!env.CONTACT_TO)return json({error:'Mail is not configured'},500);
 let data;try{data=await request.json()}catch{return json({error:'Bad request'},400)}
 const from=String(data.from||'').trim().slice(0,200),message=String(data.message||'').trim().slice(0,5000);
 const budget=String(data.budget||'—').slice(0,100),deadline=String(data.deadline||'—').slice(0,200);
 if(!/^\S+@\S+\.\S+$/.test(from)||!message)return json({error:'Email and message are required'},400);
 if(data.website)return json({ok:true}); // honeypot: bots fill hidden fields

 const {html,text}=template({from,message,budget,deadline});
 const res=await fetch('https://api.resend.com/emails',{
  method:'POST',
  headers:{authorization:`Bearer ${env.RESEND_API_KEY}`,'content-type':'application/json'},
  body:JSON.stringify({
   // a fixed sender name: a display name that is itself an email address (the visitor's) reads as spoofing and lands in spam
   from:`Portfolio contact <${env.CONTACT_FROM||'onboarding@resend.dev'}>`,
   to:[env.CONTACT_TO],
   reply_to:from,
   subject:`New project enquiry from ${from}`,
   text,html
  })
 });
 if(res.ok)return json({ok:true});
 // pass Resend's own reason along (e.g. invalid key, recipient not allowed) so it can be fixed from the browser's network tab
 const why=await res.json().catch(()=>({}));
 return json({error:'Could not send',reason:why.message||`Resend returned ${res.status}`},502);
}

export default {
 fetch(request,env){
  const {pathname}=new URL(request.url);
  if(pathname==='/api/contact'&&request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(pathname==='/api/contact')return request.method==='POST'?contact(request,env):json({error:'Method not allowed'},405);
  return env.ASSETS.fetch(request);
 }
};
