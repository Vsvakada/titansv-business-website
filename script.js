const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();

const form=document.querySelector('#contact-form');
if(form){
  const note=document.querySelector('#form-note');
  const q=new URLSearchParams(location.search);
  form.elements.source.value=[q.get('utm_source'),q.get('utm_campaign'),q.get('ref'),document.referrer].filter(Boolean).join(' | ').slice(0,300);
  document.querySelectorAll('[data-interest]').forEach(a=>a.addEventListener('click',()=>{form.elements.interest.value=a.dataset.interest;}));
  if(q.get('interest')) form.elements.interest.value=q.get('interest');
  if(!form.elements.interest.value) form.elements.interest.value='Other';
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const button=form.querySelector('button');
    const data=new FormData(form);
    button.disabled=true; note.textContent='Sending...';
    try{
      const res=await fetch(form.action,{method:'POST',body:data});
      const out=await res.json();
      if(!res.ok||!out.ok) throw new Error();
      form.reset(); note.textContent='Thank you. Your request was sent and we will contact you.';
    }catch{
      const body=[...data].filter(([k,v])=>v&&k!=='website').map(([k,v])=>`${k}: ${v}`).join('\n');
      const mail=`mailto:vsvakada@titansv.com?subject=${encodeURIComponent('TitanSV website inquiry')}&body=${encodeURIComponent(body)}`;
      note.textContent='Sorry, that did not send. Call 732-895-0029 or ';
      const a=document.createElement('a'); a.href=mail; a.textContent='email your request'; note.append(a,'.');
    }finally{button.disabled=false;}
  });
}
