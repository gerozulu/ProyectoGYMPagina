// slider.js - simple hero slider
document.addEventListener('DOMContentLoaded', function(){
  const slides = document.querySelectorAll('.slide');
  let idx = 0;
  function show(i){
    slides.forEach((s,si)=> s.classList.toggle('active', si===i));
  }
  if(slides.length){
    show(0);
    document.getElementById('nextSlide')?.addEventListener('click', ()=>{ idx = (idx+1)%slides.length; show(idx); });
    document.getElementById('prevSlide')?.addEventListener('click', ()=>{ idx = (idx-1+slides.length)%slides.length; show(idx); });
    setInterval(()=>{ idx = (idx+1)%slides.length; show(idx); }, 6000);
  }
});