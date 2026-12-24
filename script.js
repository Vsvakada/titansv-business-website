const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }));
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
    window.location.href='mailto:vsvakada@titansv.com?subject='+subject+'&body='+body;
    const note=document.querySelector('#form-note');
    if(note) note.textContent='Your email application should open with your inquiry. Please send the email to complete your request.';
  });
}