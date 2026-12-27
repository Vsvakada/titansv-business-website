// Cloudflare Pages Function: emails each website lead through Resend.
// Settings (Pages > Settings > Variables and secrets): RESEND_API_KEY, LEAD_FROM, LEAD_TO
const reply=(ok,status=200)=>Response.json({ok},{status});

export async function onRequestPost({request,env}){
  let f;
  try{f=await request.formData();}catch{return reply(false,400);}
  const get=(k,max=300)=>String(f.get(k)||'').trim().slice(0,max);
  if(get('website')) return reply(true); // spam trap
  if(!get('name')||!get('phone')||!get('state')||get('consent')!=='yes') return reply(false,400);
  if(!env.RESEND_API_KEY||!env.LEAD_FROM||!env.LEAD_TO) return reply(false,503);
  const fields=['name','phone','email','state','contact_method','interest','message','source','consent'];
  const mail={
    from:env.LEAD_FROM,
    to:env.LEAD_TO.split(',').map(s=>s.trim()),
    subject:`New website lead: ${get('interest',60).replace(/[\r\n]/g,' ')}`,
    text:fields.map(k=>`${k}: ${get(k,1500)}`).join('\n')
  };
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) mail.reply_to=get('email');
  const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify(mail)});
  return res.ok?reply(true):reply(false,502);
}
