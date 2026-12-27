const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
if(toggle&&nav){
  toggle.setAttribute('aria-controls','nav');
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open')){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.focus();
    }
  });
}
const year=document.querySelector('#year');
if(year) year.textContent=String(new Date().getFullYear());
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

// Accessible photo carousel: autoplay, arrows, dots, swipe and reduced-motion support.
const carousel=document.querySelector('#hero-carousel');
if(carousel){
  const slides=[...carousel.querySelectorAll('.photo-slide')];
  const dots=[...carousel.querySelectorAll('.carousel-dot')];
  const previous=carousel.querySelector('.carousel-prev');
  const next=carousel.querySelector('.carousel-next');
  let current=Math.max(0,slides.findIndex(slide=>slide.classList.contains('active')));
  let intervalId=null;
  let touchStartX=null;
  const showSlide=(index)=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{
      const active=i===current;
      slide.classList.toggle('active',active);
      slide.setAttribute('aria-hidden',String(!active));
      const img=slide.querySelector('img');
      if(img&&active) img.loading='eager';
    });
    dots.forEach((dot,i)=>{
      const active=i===current;
      dot.classList.toggle('active',active);
      dot.setAttribute('aria-pressed',String(active));
    });
  };
  const stop=()=>{if(intervalId!==null){window.clearInterval(intervalId);intervalId=null;}};
  const start=()=>{
    stop();
    if(!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      intervalId=window.setInterval(()=>showSlide(current+1),5500);
    }
  };
  const move=(step)=>{showSlide(current+step);start();};
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);start();}));
  if(previous) previous.addEventListener('click',()=>move(-1));
  if(next) next.addEventListener('click',()=>move(1));
  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',start);
  carousel.addEventListener('focusin',stop);
  carousel.addEventListener('focusout',event=>{if(!carousel.contains(event.relatedTarget))start();});
  carousel.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'){event.preventDefault();move(-1);}
    if(event.key==='ArrowRight'){event.preventDefault();move(1);}
  });
  carousel.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].clientX;},{passive:true});
  carousel.addEventListener('touchend',event=>{
    if(touchStartX===null)return;
    const distance=event.changedTouches[0].clientX-touchStartX;
    if(Math.abs(distance)>45)move(distance<0?1:-1);
    touchStartX=null;
  },{passive:true});
  document.addEventListener('visibilitychange',start);
  showSlide(current);
  start();
}
