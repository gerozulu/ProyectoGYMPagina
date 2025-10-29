document.addEventListener("DOMContentLoaded", () => {
  const entrenadores = {
    "Carlos R.": {
      nombre: "Carlos R.",
      especialidad: "Fuerza",
      descripcion: "Experto en fuerza, hipertrofia y levantamiento olímpico. Entrena atletas de alto rendimiento.",
      imagen: "./assets/icons/CR7 spartan elite training.png"
    },
    "Kobe L.": {
      nombre: "Kobe L.",
      especialidad: "Cardio",
      descripcion: "Especialista en resistencia y cardio avanzado. Diseña programas de alto impacto para mejorar el rendimiento.",
      imagen: "./assets/icons/Kobe bryant spartan elite training.png"
    },
    "Julián M.": {
      nombre: "Julián M.",
      especialidad: "Deporte",
      descripcion: "Entrenador multidisciplinario enfocado en técnicas deportivas, agilidad y recuperación física.",
      imagen: "./assets/icons/Neymar jr spartan elite training.png"
    }
  };

  const modal = document.getElementById("trainerModal");
  const closeBtn = modal.querySelector(".close-btn");
  const body = document.body;

  // Mostrar perfil del entrenador
  document.querySelectorAll(".btn-trainer").forEach(btn => {
    btn.addEventListener("click", () => {
      const data = entrenadores[btn.dataset.id];
      if (!data) return;

      document.getElementById("trainerImg").src = data.imagen;
      document.getElementById("trainerName").textContent = data.nombre;
      document.getElementById("trainerSpecialty").textContent = data.especialidad;
      document.getElementById("trainerDescription").textContent = data.descripcion;

      modal.classList.remove("hidden");
      body.style.overflow = "hidden";

      // Animación de entrada
      modal.querySelector(".modal-content").classList.add("show");
    });
  });

  // Cerrar modal
  const closeModal = () => {
    const content = modal.querySelector(".modal-content");
    content.classList.remove("show");
    setTimeout(() => {
      modal.classList.add("hidden");
      body.style.overflow = "auto";
    }, 300);
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });
});
