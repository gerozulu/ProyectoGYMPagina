document.addEventListener("DOMContentLoaded", () => {
  const role = localStorage.getItem("userRole");
  if (role !== "admin") {
    window.location.href = "login.html";
  }
});
