document.addEventListener("DOMContentLoaded", () => {
  // Botones y elementos
  const confirmOrder = document.getElementById("confirm-order");
  const clearCartBtn = document.getElementById("clear-cart");
  const generateInvoiceBtn = document.getElementById("generate-invoice");
  const sendEmailForm = document.getElementById("send-email-form");

  // Añadir al carrito
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.dataset.name, parseInt(btn.dataset.price)));
  });

  // Comprar ahora
  document.querySelectorAll(".buy-now").forEach(btn => {
    btn.addEventListener("click", () => {
      clearCart();
      addToCart(btn.dataset.name, parseInt(btn.dataset.price));
      showPaymentSection();
    });
  });

  // Eventos
  confirmOrder.addEventListener("click", showPaymentSection);
  clearCartBtn.addEventListener("click", clearCart);
  document.getElementById("payment-method").addEventListener("change", handlePaymentMethod);
  generateInvoiceBtn.addEventListener("click", generateInvoice);

  sendEmailForm.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    showMsg(`Factura enviada a ${email} ✅`, "success");
  });
});
