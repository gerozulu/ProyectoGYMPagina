// 📦 Carrito de compras
let cart = [];

function updateCart() {
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  cartList.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toLocaleString()}`;
    cartList.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total.toLocaleString();
}

// Mensajes visuales
function showMsg(text, type = "info", time = 3000) {
  const box = document.getElementById("msgBox");
  box.textContent = text;
  box.className = `msg ${type}`;
  box.classList.remove("hidden");
  setTimeout(() => box.classList.add("hidden"), time);
}

// Añadir producto
function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
  showMsg("Producto agregado 🛒", "success");
}

// Vaciar carrito
function clearCart() {
  cart = [];
  updateCart();
  document.getElementById("payment-section").classList.add("hidden");
  document.getElementById("invoice-section").classList.add("hidden");
  showMsg("Carrito vacío 🗑️", "warning");
}

// Mostrar pago
function showPaymentSection() {
  if (cart.length === 0) return showMsg("Tu carrito está vacío 🛒", "warning");
  document.getElementById("payment-section").classList.remove("hidden");
  showMsg("Selecciona tu método de pago 💳", "info");
}

// Cambiar formulario
function handlePaymentMethod() {
  document.querySelectorAll(".payment-form").forEach(f => f.classList.add("hidden"));
  const selected = document.getElementById("payment-method").value;
  if (selected) document.getElementById(`payment-${selected}`).classList.remove("hidden");
}

// Validaciones
function validateCard() {
  const num = document.getElementById("card-number")?.value.replace(/\s/g, "") || "";
  const name = document.getElementById("card-name")?.value.trim() || "";
  const exp = document.getElementById("card-exp")?.value.trim() || "";
  const cvv = document.getElementById("card-cvv")?.value.trim() || "";
  const numOk = /^[0-9]{16}$/.test(num);
  const expOk = /^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(exp);
  const cvvOk = /^[0-9]{3}$/.test(cvv);
  if (!numOk || !name || !expOk || !cvvOk) {
    showMsg("⚠️ Verifica los datos de la tarjeta", "warning");
    return false;
  }
  return true;
}

function validateNequi() {
  const num = document.getElementById("nequi-number")?.value.trim() || "";
  if (!/^[0-9]{10}$/.test(num)) {
    showMsg("Número Nequi inválido (10 dígitos)", "warning");
    return false;
  }
  return true;
}

// Generar factura y PDF
async function generateInvoice() {
  const method = document.getElementById("payment-method").value;
  if (!method) return showMsg("Selecciona un método de pago", "warning");
  if (method === "tarjeta" && !validateCard()) return;
  if (method === "nequi" && !validateNequi()) return;

  showMsg("Procesando pago...", "info", 2000);

  setTimeout(async () => {
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    const itemsHTML = cart.map(i => `<li>${i.name} - $${i.price.toLocaleString()}</li>`).join("");

    document.getElementById("invoice-details").innerHTML = `
      <div class="invoice-box">
        <p><strong>Productos:</strong></p>
        <ul>${itemsHTML}</ul>
        <p><strong>Método de pago:</strong> ${method.toUpperCase()}</p>
        <p><strong>Total pagado:</strong> $${total.toLocaleString()}</p>
      </div>
    `;
    document.getElementById("invoice-section").classList.remove("hidden");
    showMsg("✅ Pago completado. Factura generada.", "success");

    // 📄 Generar PDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Logo
    let logoData;
    try {
      const logoUrl = "./assets/icons/Spartanelitetraining.jpg";
      const blob = await fetch(logoUrl).then(r => r.blob());
      logoData = await new Promise(res => {
        const reader = new FileReader();
        reader.onloadend = () => res(reader.result);
        reader.readAsDataURL(blob);
      });
      doc.addImage(logoData, "JPEG", 15, 10, 30, 30);
    } catch {}

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Spartan Elite Training", 50, 20);
    doc.setFontSize(11);
    doc.text("Calle Fuerte #300 - Bogotá, Colombia", 50, 27);
    doc.text("Tel: +57 310 000 0000", 50, 33);
    doc.text("Email: contacto@spartanelite.com", 50, 39);

    doc.setFontSize(13);
    doc.text("Factura de compra", 15, 55);
    doc.setFontSize(11);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 15, 63);
    doc.text(`Método de pago: ${method.toUpperCase()}`, 15, 70);

    let y = 82;
    cart.forEach(item => {
      doc.text(`• ${item.name} - $${item.price.toLocaleString()}`, 20, y);
      y += 8;
    });

    doc.text(`Total: $${total.toLocaleString()}`, 15, y + 10);
    doc.save(`Factura_SpartanElite_${Date.now()}.pdf`);
  }, 2000);
}
