const CONFIG = {
  nombre: "Lucrecia",
  estaturaElla: 1.64,
  estaturaReal: 1.78,
  estaturaConfianza: 1.80,
  // Login (se aceptan ambas escrituras del usuario)
  usuarios: ["lucreia", "lucrecia"],
  password: "DavidSG"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Nombre en portada (se revela al iniciar sesión)
  const heroTitle = document.getElementById("heroTitle");
  if (heroTitle) {
    heroTitle.textContent = "Todo lo que hace increíble a ???";
  }

  // 2. Giro de tarjetas (clic / toque / teclado)
  const flipCards = document.querySelectorAll(".flip-card");
  flipCards.forEach((card) => {
    const toggleCard = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };

    card.addEventListener("click", toggleCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard();
      }
    });
  });

  // 3. Comparador de altura (+2 cm de confianza)
  const boostBtn = document.getElementById("boostHeightBtn");
  const myBar = document.getElementById("myHeightBar");
  const myLabel = document.getElementById("myHeightLabel");
  const heightNote = document.getElementById("heightNote");
  let boosted = false;

  if (boostBtn && myBar && myLabel && heightNote) {
    boostBtn.addEventListener("click", () => {
      boosted = !boosted;
      if (boosted) {
        myBar.style.height = "94%";
        myBar.textContent = `${CONFIG.estaturaConfianza.toFixed(2)}m`;
        myLabel.textContent = "Yo (+2 cm confianza)";
        boostBtn.textContent = "Volver a estatura real (1.78 m)";
        heightNote.textContent =
          "Modo confianza activado: 1.80 m oficiales por decreto propio. Diferencia: +16 cm.";
      } else {
        myBar.style.height = "89%";
        myBar.textContent = `${CONFIG.estaturaReal.toFixed(2)}m`;
        myLabel.textContent = "Yo (real)";
        boostBtn.textContent = "Activar +2 cm de confianza (1.80 m)";
        heightNote.textContent =
          "Diferencia actual: +14 cm. Legalmente verificable con cinta métrica.";
      }
    });
  }

  // 4. Notas interactivas de Snorlax y los dos ramos
  const sceneNoteBox = document.getElementById("sceneNoteBox");
  const notes = {
    snorlax:
      "Snorlax flotando libre al centro: duerme tranquilo, no estorba a nadie y aprueba el combo de series, comida y rojo con negro.",
    gerberas:
      "Ramo de Gerberas rojas: vibrantes, llamativas y con personalidad propia en papel negro mate con lazo rojo.",
    tulipanes:
      "Ramo de Tulipanes rojos: elegantes, con carácter y envueltos en negro y rojo para hacer juego."
  };

  const showNote = (key) => {
    if (sceneNoteBox && notes[key]) {
      sceneNoteBox.textContent = notes[key];
      sceneNoteBox.hidden = false;
    }
  };

  document.querySelectorAll("[data-note]").forEach((btn) => {
    btn.addEventListener("click", () => showNote(btn.dataset.note));
  });

  const snorlaxEl = document.getElementById("snorlaxGroup");
  const gerberasEl = document.getElementById("gerberasBouquet");
  const tulipsEl = document.getElementById("tulipsBouquet");

  snorlaxEl?.addEventListener("click", () => showNote("snorlax"));
  gerberasEl?.addEventListener("click", () => showNote("gerberas"));
  tulipsEl?.addEventListener("click", () => showNote("tulipanes"));

  // 5. Confeti en rojo, negro y blanco
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let particles = [];
  let animId = null;

  const resizeCanvas = () => {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const launchConfetti = () => {
    if (!canvas || !ctx) return;
    const colors = ["#ef4444", "#dc2626", "#ffffff", "#27272a", "#fca5a5"];
    particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 5,
      vx: -2.2 + Math.random() * 4.4,
      vy: 2.5 + Math.random() * 4.2,
      rot: Math.random() * Math.PI * 2,
      vRot: -0.12 + Math.random() * 0.24,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    if (animId) cancelAnimationFrame(animId);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      particles = particles.filter((p) => p.y < canvas.height + 30);
      if (particles.length > 0) {
        animId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();
  };

  document.getElementById("confettiBtn")?.addEventListener("click", launchConfetti);

  // Botón de alerta en barra superior
  const soundToggle = document.getElementById("soundToggle");
  let alertOn = true;
  soundToggle?.addEventListener("click", () => {
    alertOn = !alertOn;
    soundToggle.textContent = alertOn ? "Alerta: Activa" : "Alerta: Silencio";
    if (alertOn) launchConfetti();
  });

  // 6. Fotos (cantantes, galería, hermana): si falta la imagen, se queda el recuadro de relleno
  document.querySelectorAll(".singer-photo img, .photo-slot img").forEach((img) => {
    const ok = () => img.classList.add("loaded");
    const fail = () => img.remove();
    if (img.complete) {
      if (img.naturalWidth > 0) ok();
      else fail();
    } else {
      img.addEventListener("load", ok);
      img.addEventListener("error", fail);
    }
  });

  // 6b. Cosas que odia: al hacer clic cambia de foto
  const hateBtn = document.getElementById("hateBtn");
  const hateIntro = document.getElementById("hateIntro");
  const hateReveal = document.getElementById("hateReveal");
  let hateOpen = false;
  hateBtn?.addEventListener("click", () => {
    hateOpen = !hateOpen;
    hateIntro.hidden = hateOpen;
    hateReveal.hidden = !hateOpen;
    hateBtn.textContent = hateOpen ? "Volver" : "Darle clic";
    hateBtn.setAttribute("aria-expanded", String(hateOpen));
    const shown = hateOpen ? hateReveal : hateIntro;
    shown.classList.remove("pop");
    void shown.offsetWidth;
    shown.classList.add("pop");
  });

  // 8. Login
  const vault = document.getElementById("vault");
  const modal = document.getElementById("loginModal");
  const openBtn = document.getElementById("openLoginBtn");
  const cancelBtn = document.getElementById("loginCancel");
  const form = document.getElementById("loginForm");
  const userInput = document.getElementById("loginUser");
  const passInput = document.getElementById("loginPass");
  const errorBox = document.getElementById("loginError");

  const unlock = (scrollToContent) => {
    if (heroTitle) {
      heroTitle.textContent = `Todo lo que hace increíble a ${CONFIG.nombre}`;
    }
    vault?.removeAttribute("hidden");
    if (openBtn) openBtn.hidden = true;
    if (modal) modal.hidden = true;
    if (scrollToContent) {
      document.getElementById("gustos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      launchConfetti();
    }
  };

  const openModal = () => {
    if (!modal) return;
    errorBox.hidden = true;
    form.reset();
    modal.hidden = false;
    userInput?.focus();
  };

  const closeModal = () => {
    if (modal) modal.hidden = true;
    openBtn?.focus();
  };

  openBtn?.addEventListener("click", openModal);
  cancelBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = userInput.value.trim().toLowerCase();
    const pass = passInput.value;

    if (CONFIG.usuarios.includes(user) && pass === CONFIG.password) {
      try {
        sessionStorage.setItem("expediente_ok", "1");
      } catch (err) {
        /* sin almacenamiento: se pedirá de nuevo al recargar */
      }
      unlock(true);
    } else {
      errorBox.hidden = false;
      const card = modal.querySelector(".modal-card");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
      passInput.value = "";
      passInput.focus();
    }
  });

  // Mantener la sesión abierta mientras la pestaña siga activa
  try {
    if (sessionStorage.getItem("expediente_ok") === "1") unlock(false);
  } catch (err) {
    /* ignorar */
  }
});