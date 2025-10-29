let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
  { id: 1, nombre: "Juan Pérez", email: "juan@example.com" },
  { id: 2, nombre: "Ana Gómez", email: "ana@example.com" }
];

let planes = JSON.parse(localStorage.getItem("planes")) || [
  { id: 1, nombre: "Básico", precio: 59000 },
  { id: 2, nombre: "Intermedio", precio: 119000 },
  { id: 3, nombre: "Avanzado", precio: 199000 }
];

function saveData() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("planes", JSON.stringify(planes));
}

const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2500,
    background: "#0f0f0f",
    color: "#fff"
  });
};

// --------- USUARIOS ----------
function renderUsuarios() {
  const tbody = document.getElementById("tablaUsuarios");
  tbody.innerHTML = usuarios.map(u => `
    <tr>
      <td>${u.id}</td><td>${u.nombre}</td><td>${u.email}</td>
      <td>
        <button class="edit" onclick="editarUsuario(${u.id})">Editar</button>
        <button class="delete" onclick="eliminarUsuario(${u.id})">Eliminar</button>
      </td>
    </tr>`).join("");
  document.getElementById("totalUsuarios").textContent = `${usuarios.length} registrados`;
}

function agregarUsuario() {
  Swal.fire({
    title: "Nuevo Usuario",
    html: `
      <input id="nombre" class="swal2-input" placeholder="Nombre completo">
      <input id="email" type="email" class="swal2-input" placeholder="Correo">
    `,
    confirmButtonText: "Guardar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      if (!nombre || !email) Swal.showValidationMessage("Todos los campos son obligatorios");
      return { nombre, email };
    }
  }).then(res => {
    if (res.isConfirmed) {
      usuarios.push({ id: Date.now(), ...res.value });
      saveData(); renderUsuarios();
      toast("success", "Usuario agregado correctamente");
    }
  });
}

function editarUsuario(id) {
  const u = usuarios.find(x => x.id === id);
  Swal.fire({
    title: "Editar Usuario",
    html: `
      <input id="nombre" class="swal2-input" value="${u.nombre}">
      <input id="email" type="email" class="swal2-input" value="${u.email}">
    `,
    confirmButtonText: "Actualizar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      return { nombre, email };
    }
  }).then(res => {
    if (res.isConfirmed) {
      u.nombre = res.value.nombre;
      u.email = res.value.email;
      saveData(); renderUsuarios();
      toast("success", "Usuario actualizado");
    }
  });
}

function eliminarUsuario(id) {
  Swal.fire({
    title: "¿Eliminar usuario?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e60000",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  }).then(res => {
    if (res.isConfirmed) {
      usuarios = usuarios.filter(x => x.id !== id);
      saveData(); renderUsuarios();
      toast("success", "Usuario eliminado");
    }
  });
}

// --------- PLANES ----------
function renderPlanes() {
  const tbody = document.getElementById("tablaPlanes");
  tbody.innerHTML = planes.map(p => `
    <tr>
      <td>${p.id}</td><td>${p.nombre}</td><td>${p.precio.toLocaleString()}</td>
      <td>
        <button class="edit" onclick="editarPlan(${p.id})">Editar</button>
        <button class="delete" onclick="eliminarPlan(${p.id})">Eliminar</button>
      </td>
    </tr>`).join("");
  document.getElementById("totalPlanes").textContent = `${planes.length} activos`;
}

function agregarPlan() {
  Swal.fire({
    title: "Nuevo Plan",
    html: `
      <input id="nombre" class="swal2-input" placeholder="Nombre del plan">
      <input id="precio" type="number" class="swal2-input" placeholder="Precio (COP)">
    `,
    confirmButtonText: "Guardar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const precio = Number(document.getElementById("precio").value);
      if (!nombre || precio <= 0) Swal.showValidationMessage("Datos inválidos");
      return { nombre, precio };
    }
  }).then(res => {
    if (res.isConfirmed) {
      planes.push({ id: Date.now(), ...res.value });
      saveData(); renderPlanes();
      toast("success", "Plan agregado correctamente");
    }
  });
}

function editarPlan(id) {
  const p = planes.find(x => x.id === id);
  Swal.fire({
    title: "Editar Plan",
    html: `
      <input id="nombre" class="swal2-input" value="${p.nombre}">
      <input id="precio" type="number" class="swal2-input" value="${p.precio}">
    `,
    confirmButtonText: "Actualizar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const precio = Number(document.getElementById("precio").value);
      return { nombre, precio };
    }
  }).then(res => {
    if (res.isConfirmed) {
      p.nombre = res.value.nombre;
      p.precio = res.value.precio;
      saveData(); renderPlanes();
      toast("success", "Plan actualizado");
    }
  });
}

function eliminarPlan(id) {
  Swal.fire({
    title: "¿Eliminar plan?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e60000",
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar"
  }).then(res => {
    if (res.isConfirmed) {
      planes = planes.filter(x => x.id !== id);
      saveData(); renderPlanes();
      toast("success", "Plan eliminado");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderUsuarios();
  renderPlanes();

  document.getElementById("btnAgregarUsuario").onclick = agregarUsuario;
  document.getElementById("btnAgregarPlan").onclick = agregarPlan;
});
