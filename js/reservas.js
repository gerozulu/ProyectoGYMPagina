// ==== reservas.js ====
// Controla la agenda principal de creación y almacenamiento

document.addEventListener("DOMContentLoaded", () => {
    const agendaForm = document.getElementById("agendaForm");
    const agendaList = document.getElementById("agendaList");
    const nombreUsuarioInput = document.getElementById("nombreUsuario");

    // === 1️⃣ Cargar nombre de usuario guardado ===
    const usuarioGuardado = localStorage.getItem("nombreUsuario");
    if (usuarioGuardado) nombreUsuarioInput.value = usuarioGuardado;

    // === 2️⃣ Guardar el nombre automáticamente ===
    nombreUsuarioInput.addEventListener("input", () => {
        localStorage.setItem("nombreUsuario", nombreUsuarioInput.value);
    });

    // === 3️⃣ Cargar agenda existente ===
    let agenda = JSON.parse(localStorage.getItem("agenda")) || [];

    // === 4️⃣ Mostrar agenda ===
    function mostrarAgenda() {
        if (agenda.length === 0) {
            agendaList.innerHTML = "<p>No hay clases programadas.</p>";
            return;
        }

        agendaList.innerHTML = agenda
            .map((item, index) => `
                <div class="agenda-item">
                    <h4>${item.clase}</h4>
                    <p><strong>Entrenador:</strong> ${item.entrenador}</p>
                    <p><strong>Fecha:</strong> ${item.fecha} ${item.hora}</p>
                    <p><strong>Duración:</strong> ${item.duracion} min</p>
                    <p><strong>Capacidad:</strong> ${item.capacidad}</p>
                    <p><strong>Usuario:</strong> ${item.nombreUsuario}</p>
                    <p><strong>Teléfono:</strong> ${item.telefonoUsuario}</p>
                    <button class="btn-eliminar" data-index="${index}">🗑 Eliminar</button>
                </div>
            `)
            .join("");

        // Botones de eliminar
        document.querySelectorAll(".btn-eliminar").forEach(btn => {
            btn.addEventListener("click", e => {
                eliminarClase(e.target.getAttribute("data-index"));
            });
        });
    }

    // === 5️⃣ Guardar nueva clase ===
    agendaForm.addEventListener("submit", e => {
        e.preventDefault();

        const nuevaClase = {
            id: Date.now(),
            clase: document.getElementById("clase").value.trim(),
            entrenador: document.getElementById("entrenador").value.trim(),
            fecha: document.getElementById("fecha").value,
            hora: document.getElementById("hora").value,
            capacidad: parseInt(document.getElementById("capacidad").value),
            duracion: parseInt(document.getElementById("duracion").value),
            nombreUsuario: document.getElementById("nombreUsuario").value.trim(),
            telefonoUsuario: document.getElementById("telefonoUsuario").value.trim(),
            estado: "Confirmada"
        };

        if (!nuevaClase.clase || !nuevaClase.entrenador || !nuevaClase.fecha || !nuevaClase.hora) {
            Swal.fire("Error", "Por favor completa todos los campos.", "error");
            return;
        }

        agenda.push(nuevaClase);
        localStorage.setItem("agenda", JSON.stringify(agenda));

        Swal.fire("Clase guardada", "La clase ha sido registrada exitosamente.", "success");

        agendaForm.reset();
        mostrarAgenda();

        // Actualizar reporte en tiempo real
        document.dispatchEvent(new CustomEvent("actualizarReporte"));
    });

    // === 6️⃣ Eliminar clase ===
    function eliminarClase(index) {
        Swal.fire({
            title: "¿Eliminar esta clase?",
            text: "No podrás recuperarla después.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(result => {
            if (result.isConfirmed) {
                agenda.splice(index, 1);
                localStorage.setItem("agenda", JSON.stringify(agenda));
                mostrarAgenda();
                document.dispatchEvent(new CustomEvent("actualizarReporte"));
                Swal.fire("Eliminada", "La clase fue eliminada.", "success");
            }
        });
    }

    mostrarAgenda();
});
