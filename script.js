
const ADVENT_YEAR = 2026;

const surprises = [
  {
    title: "¡Empieza nuestro diciembre!",
    message: "Bienvenido a nuestro calendario de Adviento. He preparado 24 sorpresas para ti. Espero que cada una te saque una sonrisa. Te quiero muchísimo. ❤️"
  },
  {
    title: "Un recuerdo nuestro",
    message: "Hay momentos contigo que repetiría una y mil veces. Este es uno de ellos.",
    photo: "fotos/foto1.jpg"
  },
  {
    title: "Las cosas que me encantan de ti",
    message: "Tu sonrisa, tu forma de ser, cómo me haces reír, tus abrazos y muchísimas cosas más."
  },
  {
    title: "Una cartita para ti",
    message: "Quiero que sepas lo feliz que me hace tenerte en mi vida. Gracias por todos nuestros momentos bonitos. ❤️"
  },
  {
    title: "Nuestra foto",
    message: "Una foto que siempre me recordará lo bonito que es compartir momentos contigo.",
    photo: "fotos/foto2.jpg"
  },
  {
    title: "Nuestra canción",
    message: "Hoy toca escuchar esa canción que me recuerda a nosotros. ❤️"
  },
  {
    title: "Un vale especial",
    message: "Este vale se puede canjear por una cita juntos. ¡Tú eliges el plan!"
  },
  {
    title: "Un momento inolvidable",
    message: "Me encanta recordar todas las aventuras que hemos vivido juntos.",
    photo: "fotos/foto3.jpg"
  },
  {
    title: "Gracias por todo",
    message: "Gracias por cada risa, cada conversación y cada momento compartido."
  },
  {
    title: "Mi persona favorita",
    message: "Si tuviera que elegir a alguien con quien compartir mis momentos favoritos, te elegiría a ti."
  },
  {
    title: "Una sorpresa",
    message: "Hoy quiero recordarte que eres alguien muy especial para mí."
  },
  {
    title: "Una carta de amor",
    message: "Me encanta poder crear recuerdos contigo. Espero que nos queden muchísimos más."
  },
  {
    title: "Nuestro plan perfecto",
    message: "Un día juntos, sin prisas, haciendo algo que nos encante a los dos."
  },
  {
    title: "Una sonrisa",
    message: "Espero que hoy sonrías mucho. ❤️"
  },
  {
    title: "Lo que admiro de ti",
    message: "Admiro tu forma de ser y todas esas pequeñas cosas que te hacen único."
  },
  {
    title: "Otro recuerdo",
    message: "Cada fotografía nuestra guarda una historia que me encanta recordar."
  },
  {
    title: "Una promesa",
    message: "Quiero seguir creando momentos bonitos contigo."
  },
  {
    title: "Un abrazo pendiente",
    message: "Este regalo se puede cambiar por un abrazo muy largo. ❤️"
  },
  {
    title: "Mi parte favorita",
    message: "Mi parte favorita de muchos días es compartirlos contigo."
  },
  {
    title: "Una pequeña sorpresa",
    message: "Hoy tienes una misión: pensar en nuestro próximo plan juntos."
  },
  {
    title: "Te quiero por...",
    message: "Por cómo eres, por cómo me tratas y por todos los momentos que compartimos."
  },
  {
    title: "Ya casi es Navidad",
    message: "Espero que estés disfrutando de todas tus sorpresas."
  },
  {
    title: "Mañana es el gran día",
    message: "Guarda un poquito de ilusión porque mañana te espera el último regalo."
  },
  {
    title: "¡Feliz Navidad!",
    message: "Gracias por formar parte de mi vida y hacerla tan especial. Te quiero muchísimo. ❤️🎄"
  }
];

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const today = new Date();

function isUnlocked(day) {
  const unlockDate = new Date(
    ADVENT_YEAR, 11, day, 0, 0, 0
  );

  return today >= unlockDate;
}

function openSurprise(day) {
  if (!isUnlocked(day)) return;

  const surprise = surprises[day - 1];

  document.getElementById("modalDay").textContent =
    `DICIEMBRE · DÍA ${day}`;

  document.getElementById("modalTitle").textContent =
    surprise.title;

  document.getElementById("modalMessage").textContent =
    surprise.message;

  const photo = document.getElementById("modalPhoto");

  if (surprise.photo) {
    photo.src = surprise.photo;
    photo.hidden = false;
  } else {
    photo.hidden = true;
    photo.removeAttribute("src");
  }

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeSurprise() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

surprises.forEach((surprise, index) => {
  const day = index + 1;
  const unlocked = isUnlocked(day);

  const button = document.createElement("button");

  button.className = "door";
  button.disabled = !unlocked;

  if (unlocked) {
    button.innerHTML =
      `<span class="gift">🎁</span>
       <span class="number">${day}</span>`;

    button.addEventListener("click", () => openSurprise(day));
  } else {
    button.innerHTML =
      `<span class="gift">🔒</span>
       <span class="number">${day}</span>`;
  }

  calendar.appendChild(button);
});

document.getElementById("closeModal")
  .addEventListener("click", closeSurprise);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeSurprise();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSurprise();
});
