// CONFIGURACIÓN: reemplaza el número por el WhatsApp comercial con indicativo de país.
// Colombia: 57 + número celular, sin espacios, signos ni ceros iniciales.
const WHATSAPP_NUMBER = "573000000000"; // REEMPLAZAR POR TU NÚMERO REAL

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    if (WHATSAPP_NUMBER === "573000000000") {
      event.preventDefault();
      document.querySelector("#contacto").scrollIntoView({behavior:"smooth"});
      alert("Configura primero tu número de WhatsApp en assets/js/main.js para activar este enlace.");
    } else {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero conocer HidroVeredal y solicitar una demostración.")}`;
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
});

document.getElementById("leadForm").addEventListener("submit", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER === "573000000000") {
    alert("Antes de recibir solicitudes, configura tu número de WhatsApp en assets/js/main.js.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = [
    "Hola, quiero información sobre HidroVeredal.",
    `Nombre: ${data.get("name")}`,
    `Acueducto/organización: ${data.get("organization")}`,
    `Municipio: ${data.get("municipality") || "No indicado"}`,
    `Suscriptores: ${data.get("subscribers") || "No indicado"}`,
    `Necesidad: ${data.get("message") || "Deseo una demostración"}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
