// Cambio de secciones
document.querySelectorAll(".sidebar li[data-section]").forEach(li => {
  li.addEventListener("click", () => {
    document.querySelectorAll(".sidebar li").forEach(l => l.classList.remove("active"));
    li.classList.add("active");

    document.querySelectorAll(".admin-section").forEach(sec => sec.classList.add("hidden"));
    const section = document.getElementById(li.dataset.section);
    if (section) section.classList.remove("hidden");
  });
});

// Cerrar sesión
document.getElementById("cerrarSesion").addEventListener("click", () => {
  localStorage.removeItem("userRole");
  Swal.fire({
    icon: "success",
    title: "Sesión cerrada",
    text: "Redirigiendo al login...",
    showConfirmButton: false,
    timer: 2000,
    background: "#0f0f0f",
    color: "#fff"
  });
  setTimeout(() => (window.location.href = "login.html"), 2000);
});
