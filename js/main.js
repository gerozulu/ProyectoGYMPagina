// main.js - utilities: year, forms fallback, simple fade-in on scroll
document.addEventListener('DOMContentLoaded', function(){
  const year = new Date().getFullYear();
  document.querySelectorAll('[id^=year]').forEach(el => el.textContent = year);

  // fade-in elements
  const faders = document.querySelectorAll('.fade-in');
  function checkFade(){
    faders.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if(top < window.innerHeight - 60) el.classList.add('visible');
    });
  }
  checkFade();
  window.addEventListener('scroll', checkFade);

  // contact form generic handler
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();
      if(!name || !email || !msg){ alert('Completa todos los campos.'); return; }
      // simulate send
      document.getElementById('contactConfirm')?.classList.remove('hidden');
      contactForm.reset();
      setTimeout(()=> document.getElementById('contactConfirm')?.classList.add('hidden'), 3500);
    });
  }
});