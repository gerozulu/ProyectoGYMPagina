document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPass").value.trim();

      // --- Credenciales del administrador ---
      const adminEmail = "admin@spartan.com";
      const adminPass = "admin123";

      // --- Verificar si es admin ---
      if (email === adminEmail && password === adminPass) {
        localStorage.setItem("userRole", "admin");
        alert("Bienvenido Administrador — Redirigiendo al panel...");
        window.location.href = "admin.html";
        return;
      }

      // --- Verificar usuarios normales ---
      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const user = usuarios.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("userRole", "usuario");
        alert("Inicio de sesión exitoso. Bienvenido a Spartan Elite.");
        window.location.href = "index.html";
      } else {
        const errorDiv = document.getElementById("loginError");
        errorDiv.textContent = "Correo o contraseña incorrectos.";
        errorDiv.classList.remove("hidden");
        setTimeout(() => errorDiv.classList.add("hidden"), 3000);
      }
    });
  }
});
