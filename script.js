// Script de NÓMADA
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-outline");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("✅ Mochila agregada a tu carrito");
    });
  });
});
