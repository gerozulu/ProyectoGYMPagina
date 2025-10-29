// app.js - main app logic: plans toggle, auth simulated with localStorage, gallery lightbox, trainer modal, testimonials
document.addEventListener('DOMContentLoaded', function(){

  // Users counter simulation
  const counterEl = document.getElementById('user-counter');
  if(counterEl){
    let count = 1350;
    counterEl.textContent = count.toLocaleString();
    setInterval(function(){ count += Math.floor(Math.random()*4); counterEl.textContent = count.toLocaleString(); }, 3500);
  }

  // Plans toggle (monthly/yearly)
  const planToggle = document.getElementById('plan-toggle');
  if(planToggle){
    planToggle.addEventListener('click', function(){
      const yearly = planToggle.dataset.yearly === 'true';
      planToggle.dataset.yearly = (!yearly).toString();
      planToggle.textContent = yearly ? 'Mostrar anual' : 'Mostrar mensual';
      document.querySelectorAll('.price').forEach(function(p){
        const base = parseInt(p.dataset.base || '0', 10);
        if(!yearly){ p.textContent = 'COP ' + (base*10).toLocaleString() + ' / año'; }
        else { p.textContent = 'COP ' + base.toLocaleString() + ' / mes'; }
      });
    });
  }

  // Registration (localStorage)
  const registerForm = document.getElementById('registerForm');
  if(registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('fullname').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pass = document.getElementById('regPass').value;
      const pass2 = document.getElementById('regPass2').value;
      const msgEl = document.getElementById('registerMsg');
      if(!name || !email || !pass || !pass2){ msgEl.textContent = 'Completa todos los campos.'; msgEl.classList.remove('hidden'); return; }
      if(pass.length < 8){ msgEl.textContent = 'La contraseña debe tener al menos 8 caracteres.'; msgEl.classList.remove('hidden'); return; }
      if(pass !== pass2){ msgEl.textContent = 'Las contraseñas no coinciden.'; msgEl.classList.remove('hidden'); return; }
      const users = JSON.parse(localStorage.getItem('spartan_users') || '[]');
      if(users.find(function(u){ return u.email===email;})){ msgEl.textContent = 'El correo ya está registrado.'; msgEl.classList.remove('hidden'); return; }
      users.push({name:name,email:email,pass:pass});
      localStorage.setItem('spartan_users', JSON.stringify(users));
      msgEl.textContent = 'Cuenta creada correctamente. Redirigiendo a login...'; msgEl.classList.remove('hidden');
      setTimeout(function(){ window.location.href='login.html'; }, 1200);
    });
  }

  // Login (localStorage)
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPass').value;
      const users = JSON.parse(localStorage.getItem('spartan_users') || '[]');
      var user = users.find(function(u){ return u.email===email && u.pass===pass; });
      const err = document.getElementById('loginError');
      if(user){ localStorage.setItem('spartan_logged', JSON.stringify({email:email,name:user.name})); alert('Login correcto. Redirigiendo...'); window.location.href='index.html'; }
      else { if(err){ err.textContent='Credenciales incorrectas.'; err.classList.remove('hidden'); setTimeout(function(){ err.classList.add('hidden'); },3000); } }
    });
  }

  // Trainer modal (delegation)
  document.addEventListener('click', function(e){
    if(e.target.matches('.btn-trainer')){
      const id = e.target.dataset.id;
      const modal = document.getElementById('trainerModal');
      modal.querySelector('.modal-content').innerHTML = '<h3>Entrenador ' + id + '</h3><p>Especialidad: Fuerza y rendimiento</p><p>Bio breve: Entrenador certificado con 8 años de experiencia.</p><div style="text-align:right"><button id="closeTrainer" class="btn btn-outline">Cerrar</button></div>';
      modal.classList.add('open');
    }
    if(e.target.id === 'closeTrainer' || e.target.classList.contains('modal-close')){
      var m = document.getElementById('trainerModal'); if(m) m.classList.remove('open');
    }
  });

  // Gallery lightbox
  const galleryImgs = document.querySelectorAll('.gallery-grid img');
  const lightbox = document.createElement('div'); lightbox.className='modal'; document.body.appendChild(lightbox);
  galleryImgs.forEach(function(img){
    img.addEventListener('click', function(){ lightbox.innerHTML = '<div class="modal-content"><img src="' + img.src + '" style="width:100%;height:auto;border-radius:6px"/><div style="text-align:right;margin-top:8px"><button class="modal-close btn btn-outline">Cerrar</button></div></div>'; lightbox.classList.add('open'); });
  });
  document.addEventListener('click', function(e){ if(e.target.classList && e.target.classList.contains('modal-close')){ document.querySelectorAll('.modal').forEach(function(m){ m.classList.remove('open'); }); } });

  // Testimonials carousel simple
  const tests = document.querySelectorAll('.test-card');
  if(tests.length){
    var t=0;
    tests.forEach(function(c,i){ c.style.display = i===0 ? 'block' : 'none'; });
    setInterval(function(){
      tests.forEach(function(c,i){ c.style.display = i===t ? 'block' : 'none'; });
      t = (t+1) % tests.length;
    },5000);
  }

});