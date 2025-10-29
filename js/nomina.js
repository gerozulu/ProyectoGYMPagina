document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ nomina.js activo");

    // ---- BASE DE DATOS TEMPORAL ----
    const datosNomina = {
        "1": { nombre: "Javier R. (Entrenador)", tarifaHora: 20.00, horasTrabajadas: 160 },
        "2": { nombre: "Laura M. (Administradora)", tarifaHora: 15.00, horasTrabajadas: 180 }
    };

    const horasForm = document.getElementById("horasForm");
    const generarNominaForm = document.getElementById("generarNominaForm");
    const registroHorasRecientes = document.getElementById("registroHorasRecientes");
    let registrosRecientes = [];


    /* ===============================
       REGISTRO DE HORAS
    =============================== */

    function actualizarRegistros() {
        if (!registrosRecientes.length) {
            registroHorasRecientes.innerHTML = `<p style="color:#888;">No hay registros recientes.</p>`;
            return;
        }

        let html = "";

        registrosRecientes
            .slice(-5)
            .reverse()
            .forEach(r => {
                html += `
                <div class="registro-item">
                    <strong>${r.empleado}</strong> — ${r.fecha}  
                    <span class="hrs">${r.horas} hrs</span>
                </div>
            `;
            });

        registroHorasRecientes.innerHTML = html;
    }


    if (horasForm) {
        horasForm.addEventListener("submit", e => {
            e.preventDefault();

            const empleado = document.getElementById("empleadoId").value.trim().toUpperCase();
            const fecha = document.getElementById("fechaTrabajada").value;
            const horas = parseFloat(document.getElementById("horas").value);

            if (!empleado || !fecha || isNaN(horas) || horas <= 0) {
                return mostrarMensaje("Por favor completa todos los campos correctamente", "error");
            }

            registrosRecientes.push({ empleado, fecha, horas });

            mostrarMensaje(`✅ Registraste ${horas} hrs para ${empleado}`);

            horasForm.reset();
            actualizarRegistros();
        });
    }


    /* ===============================
       GENERAR NÓMINA
    =============================== */

    if (generarNominaForm) {
        generarNominaForm.addEventListener("submit", e => {
            e.preventDefault();

            const empleadoId = document.getElementById("empleadoNomina").value;
            const periodo = document.getElementById("periodoNomina").value;
            
            if (!empleadoId) {
                return mostrarMensaje("Selecciona un empleado", "error");
            }

            const data = datosNomina[empleadoId];
            if (!data) {
                return mostrarMensaje("Empleado no encontrado", "error");
            }

            const bruto = data.horasTrabajadas * data.tarifaHora;
            const impuestos = bruto * 0.10;
            const neto = bruto - impuestos;

            document.getElementById("reciboEmpleado").textContent = data.nombre;
            document.getElementById("reciboPeriodo").textContent = periodo;
            document.getElementById("reciboHoras").textContent = data.horasTrabajadas.toFixed(2);
            document.getElementById("reciboTarifa").textContent = `$${data.tarifaHora.toFixed(2)}`;
            document.getElementById("reciboBruto").textContent = `$${bruto.toFixed(2)}`;
            document.getElementById("reciboImpuestos").textContent = `$${impuestos.toFixed(2)}`;
            document.getElementById("reciboNeto").textContent = `$${neto.toFixed(2)}`;

            mostrarMensaje(`✅ Nómina de ${data.nombre} lista`);
        });
    }


    /* ===============================
       IMPRIMIR 📄
    =============================== */

    window.imprimirRecibo = () => {
        const empleado = document.getElementById("reciboEmpleado").textContent;

        if (empleado === "N/A") {
            return mostrarMensaje("Primero calcula una nómina", "error");
        }

        window.print();
    };


    /* ===============================
       UTILIDADES
    =============================== */

    function mostrarMensaje(msg, tipo = "ok") {
        const div = document.createElement("div");
        div.className = `mensaje ${tipo}`;
        div.textContent = msg;

        document.body.appendChild(div);

        setTimeout(() => {
            div.classList.add("activo");
        }, 50);

        setTimeout(() => {
            div.classList.remove("activo");
            setTimeout(() => div.remove(), 400);
        }, 2500);
    }

});
