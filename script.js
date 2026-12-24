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

// Accessible automatic photo transitions with manual dot controls.
const carousel=document.querySelector('#hero-carousel');
if(carousel){
  const slides=[...carousel.querySelectorAll('.photo-slide')];
  const dots=[...carousel.querySelectorAll('.carousel-dot')];
  let current=0;
  let intervalId;
  const showSlide=(index)=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{
      const active=i===current;
      slide.classList.toggle('active',active);
      slide.setAttribute('aria-hidden',String(!active));
      if(i===current) slide.querySelector('img').loading='eager';
    });
    dots.forEach((dot,i)=>{
      const active=i===current;
      dot.classList.toggle('active',active);
      dot.setAttribute('aria-pressed',String(active));
    });
  };
  const stop=()=>{if(intervalId) window.clearInterval(intervalId);};
  const start=()=>{stop();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) intervalId=window.setInterval(()=>showSlide(current+1),6000);};
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);start();}));
  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',start);
  carousel.addEventListener('focusin',stop);
  carousel.addEventListener('focusout',start);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  start();
}
