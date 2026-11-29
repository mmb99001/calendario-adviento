
const ventanas = document.getElementById("ventanas");
const modal = document.getElementById("modal");
const titulo = document.getElementById("titulo-regalo");
const mensaje = document.getElementById("mensaje-regalo");
const cerrar = document.getElementById("cerrar");

// Regalos de ejemplo (puedes personalizarlos)
const regalos = [
  "¡Hoy empieza la magia de la Navidad! 🎄",
  "Un abrazo enorme para ti ❤️",
  "Hoy toca escuchar tu canción favorita 🎶",
  "¡Que hoy tengas un día precioso! ✨",
  "Un pequeño recordatorio: eres increíble 💌",
  "Hoy toca una chocolatina imaginaria 🍫",
  "¡Sonríe, que ya queda menos para Navidad! 🎅",
  "Hoy te regalo un momento de tranquilidad 🕯️",
  "Una sorpresa llena de cariño 🎁",
  "¡Que la magia te acompañe hoy! ⭐",
  "Hoy toca una película navideña 🍿",
  "Un deseo bonito para ti ❄️",
  "¡Un poquito de alegría para tu día! 🎄",
  "Hoy toca una canción navideña 🎵",
  "Un abrazo calentito de invierno 🧣",
  "¡Mitad de diciembre, mitad de magia! ✨",
  "Hoy toca un momento para disfrutar ☕",
  "Una pequeña sorpresa para ti 💝",
  "¡La Navidad está cada vez más cerca! 🎄",
  "Hoy te mereces algo bonito 🌟",
  "Un deseo navideño para ti 🎁",
  "¡Que nunca te falte la ilusión! ❄️",
  "Mañana es casi Navidad... 🎅",
  "¡Feliz Nochebuena y Feliz Navidad! 🎄❤️"
];

// Recuperar las ventanas que ya se han abierto
let abiertas = JSON.parse(localStorage.getItem("ventanasAbiertas") || "[]");

// Crear las 24 ventanas
for (let i = 1; i <= 24; i++) {
  const boton = document.createElement("button");

  boton.className = "ventana";
  boton.textContent = i;
  boton.setAttribute("aria-label", "Abrir día " + i);

  if (abiertas.includes(i)) {
    boton.classList.add("abierta");
  }

  boton.addEventListener("click", () => {
    titulo.textContent = "Día " + i + " 🎄";
    mensaje.textContent = regalos[i - 1];

    modal.classList.add("visible");

    if (!abiertas.includes(i)) {
      abiertas.push(i);
      localStorage.setItem("ventanasAbiertas", JSON.stringify(abiertas));
      boton.classList.add("abierta");
    }
  });

  ventanas.appendChild(boton);
}

// Cerrar la ventana emergente
cerrar.addEventListener("click", () => {
  modal.classList.remove("visible");
});

// Cerrar al pulsar fuera del contenido
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("visible");
  }
});
