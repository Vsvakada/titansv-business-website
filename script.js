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
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent('TitanSV website inquiry: '+(data.get('interest')||'General question'));
    const body=encodeURIComponent(
      'Name: '+(data.get('name')||'')+'\n'+
      'Email: '+(data.get('email')||'')+'\n'+
      'Phone: '+(data.get('phone')||'Not provided')+'\n'+
      'Interest: '+(data.get('interest')||'')+'\n\n'+
      'Message:\n'+(data.get('message')||'Not provided')
    );
    const note=document.querySelector('#form-note');
    if(note) note.textContent='Opening your email application. Review the message and send it to complete your inquiry.';
    window.location.href='mailto:vsvakada@titansv.com?subject='+subject+'&body='+body;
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
