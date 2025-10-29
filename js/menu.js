// menu.js - responsive menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const toggles = document.querySelectorAll('[id^=menu-toggle]');
  toggles.forEach(btn=>{
    btn.addEventListener('click', function(){
      const nav = document.querySelector('#main-nav') || document.querySelector('.nav');
      if(!nav) return;
      nav.classList.toggle('open');
      if(nav.classList.contains('open')){
        nav.style.display='block';
        nav.style.position='absolute';
        nav.style.right='16px';
        nav.style.top='70px';
        nav.style.background='#0b0b0b';
        nav.style.padding='12px';
        nav.style.borderRadius='8px';
      } else {
        nav.style.display='';
      }
    });
  });
});