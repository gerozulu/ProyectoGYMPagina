// ==== reservas_reporte.js ====
// Genera y actualiza el reporte de reservas (tabla)

document.addEventListener("DOMContentLoaded", () => {
    const reporteBody = document.getElementById("reporteBody");

    function cargarReporte() {
        const agenda = JSON.parse(localStorage.getItem("agenda")) || [];

        if (agenda.length === 0) {
            reporteBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center;">No hay reservas registradas.</td>
                </tr>`;
            return;
        }

        reporteBody.innerHTML = agenda
            .map((item, i) => `
                <tr>
                    <td>#${i + 1}</td>
                    <td>${item.clase}</td>
                    <td>${item.fecha} ${item.hora}</td>
                    <td>${item.entrenador}</td>
                    <td>${item.nombreUsuario}</td>
                    <td style="color:${item.estado === "Confirmada" ? "green" : "orange"};">
                        ${item.estado}
                    </td>
                </tr>
            `)
            .join("");
    }

    // Cargar reporte al iniciar
    cargarReporte();

    // Escuchar cuando se actualice la agenda desde reservas.js
    document.addEventListener("actualizarReporte", cargarReporte);
});
