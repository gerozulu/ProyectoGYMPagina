// --- Datos simulados iniciales ---
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [
  { id: 1, nombre: "Juan Pérez", email: "juan@example.com" },
  { id: 2, nombre: "Ana Gómez", email: "ana@example.com" },
];

let planes = JSON.parse(localStorage.getItem("planes")) || [
  { id: 1, nombre: "Básico", precio: 59000 },
  { id: 2, nombre: "Intermedio", precio: 119000 },
  { id: 3, nombre: "Avanzado", precio: 199000 },
];

// --- Guardar en localStorage ---
const saveData = () => {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  localStorage.setItem("planes", JSON.stringify(planes));
};

// --- Alerta rápida estilo Spartan ---
const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2500,
    background: "#0f0f0f",
    color: "#fff",
  });
};

// --- Renderizar usuarios ---
function renderUsuarios() {
  const tbody = document.querySelector("#usuarios tbody");
  if (!tbody) return;
  tbody.innerHTML = usuarios
    .map(
      (u) => `
    <tr>
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.email}</td>
      <td>
        <button class="edit" onclick="editarUsuario(${u.id})">Editar</button>
        <button class="delete" onclick="eliminarUsuario(${u.id})">Eliminar</button>
      </td>
    </tr>`
    )
    .join("");
}

// --- Agregar usuario ---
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
      if (!nombre || !email) {
        Swal.showValidationMessage("⚠️ Todos los campos son obligatorios");
        return false;
      }
      return { nombre, email };
    },
  }).then((res) => {
    if (res.isConfirmed) {
      const nuevo = { id: Date.now(), ...res.value };
      usuarios.push(nuevo);
      saveData();
      renderUsuarios();
      toast("success", "Usuario agregado correctamente");
    }
  });
}

// --- Editar usuario ---
function editarUsuario(id) {
  const user = usuarios.find((u) => u.id === id);
  if (!user) return;
  Swal.fire({
    title: "Editar Usuario",
    html: `
      <input id="nombre" class="swal2-input" value="${user.nombre}">
      <input id="email" type="email" class="swal2-input" value="${user.email}">
    `,
    confirmButtonText: "Actualizar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      if (!nombre || !email) {
        Swal.showValidationMessage("⚠️ Todos los campos son obligatorios");
        return false;
      }
      return { nombre, email };
    },
  }).then((res) => {
    if (res.isConfirmed) {
      user.nombre = res.value.nombre;
      user.email = res.value.email;
      saveData();
      renderUsuarios();
      toast("success", "Usuario actualizado");
    }
  });
}

// --- Eliminar usuario ---
function eliminarUsuario(id) {
  Swal.fire({
    title: "¿Eliminar usuario?",
    text: "Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#e60000",
  }).then((res) => {
    if (res.isConfirmed) {
      usuarios = usuarios.filter((u) => u.id !== id);
      saveData();
      renderUsuarios();
      toast("success", "Usuario eliminado");
    }
  });
}

// --- Renderizar planes ---
function renderPlanes() {
  const tbody = document.querySelector("#planes tbody");
  if (!tbody) return;
  tbody.innerHTML = planes
    .map(
      (p) => `
    <tr>
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.precio.toLocaleString()}</td>
      <td>
        <button class="edit" onclick="editarPlan(${p.id})">Editar</button>
        <button class="delete" onclick="eliminarPlan(${p.id})">Eliminar</button>
      </td>
    </tr>`
    )
    .join("");
}

// --- Agregar plan ---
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
      const precio = Number(document.getElementById("precio").value.trim());
      if (!nombre || !precio || precio <= 0) {
        Swal.showValidationMessage("⚠️ Ingresa nombre y precio válidos");
        return false;
      }
      return { nombre, precio };
    },
  }).then((res) => {
    if (res.isConfirmed) {
      const nuevo = { id: Date.now(), ...res.value };
      planes.push(nuevo);
      saveData();
      renderPlanes();
      toast("success", "Plan agregado correctamente");
    }
  });
}

// --- Editar plan ---
function editarPlan(id) {
  const plan = planes.find((p) => p.id === id);
  if (!plan) return;
  Swal.fire({
    title: "Editar Plan",
    html: `
      <input id="nombre" class="swal2-input" value="${plan.nombre}">
      <input id="precio" type="number" class="swal2-input" value="${plan.precio}">
    `,
    confirmButtonText: "Actualizar",
    confirmButtonColor: "#e60000",
    preConfirm: () => {
      const nombre = document.getElementById("nombre").value.trim();
      const precio = Number(document.getElementById("precio").value.trim());
      if (!nombre || !precio || precio <= 0) {
        Swal.showValidationMessage("⚠️ Ingresa datos válidos");
        return false;
      }
      return { nombre, precio };
    },
  }).then((res) => {
    if (res.isConfirmed) {
      plan.nombre = res.value.nombre;
      plan.precio = res.value.precio;
      saveData();
      renderPlanes();
      toast("success", "Plan actualizado");
    }
  });
}

// --- Eliminar plan ---
function eliminarPlan(id) {
  Swal.fire({
    title: "¿Eliminar plan?",
    text: "Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#e60000",
  }).then((res) => {
    if (res.isConfirmed) {
      planes = planes.filter((p) => p.id !== id);
      saveData();
      renderPlanes();
      toast("success", "Plan eliminado");
    }
  });
}

// --- Inicializar ---
document.addEventListener("DOMContentLoaded", () => {
  renderUsuarios();
  renderPlanes();
});
