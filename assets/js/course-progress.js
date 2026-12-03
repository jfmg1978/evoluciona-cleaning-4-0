(function () {
  "use strict";

  const STORAGE_KEY = "evoluciona-cleaning-4.0:ECL-M07-TDI:progreso";
  const VERSION = 1;
  const PASS_MARK = 0.7;
  const BLOCK_MESSAGES = {
    2: "Supera el test del Bloque 1 para desbloquearlo.",
    3: "Disponible en próximas fases del prototipo.",
    4: "Disponible en próximas fases del prototipo.",
    5: "Disponible en próximas fases del prototipo.",
    6: "Disponible en próximas fases del prototipo.",
    7: "Disponible en próximas fases del prototipo."
  };

  function emptyProgress() {
    return {
      version: VERSION,
      course: "ECL-M07-TDI",
      blocks: { "1": { available: true }, "2": { available: false }, "3": { available: false }, "4": { available: false }, "5": { available: false }, "6": { available: false }, "7": { available: false } }
    };
  }

  function read() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!stored || stored.version !== VERSION || stored.course !== "ECL-M07-TDI") return emptyProgress();
      return stored;
    } catch (error) {
      return emptyProgress();
    }
  }

  function write(progress) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (error) { /* almacenamiento opcional */ }
  }

  function isBlock1Approved() {
    return read().blocks["1"].approved === true;
  }

  function recordTestResult(correct, total) {
    const minimum = Math.ceil(total * PASS_MARK);
    const progress = read();
    if (correct >= minimum) {
      progress.blocks["1"].approved = true;
      progress.blocks["1"].score = correct;
      progress.blocks["1"].total = total;
      progress.blocks["2"].available = true;
      write(progress);
    }
    return { passed: correct >= minimum, minimum, correct, total };
  }

  function addLock(link, message) {
    link.classList.add("cf-nav__link--locked");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("title", message);
    if (!link.querySelector(".cf-nav__lock")) {
      const lock = document.createElement("span");
      lock.className = "cf-nav__lock";
      lock.setAttribute("aria-hidden", "true");
      lock.textContent = "🔒";
      link.appendChild(lock);
    }
    link.addEventListener("click", function (event) {
      event.preventDefault();
      let live = document.getElementById("course-progress-message");
      if (!live) {
        live = document.createElement("div");
        live.id = "course-progress-message";
        live.className = "cf-sr-only";
        live.setAttribute("role", "status");
        document.body.appendChild(live);
      }
      live.textContent = message;
    });
  }

  function updateNavigation() {
    const approved = isBlock1Approved();
    document.querySelectorAll("[data-course-block]").forEach(function (link) {
      const block = Number(link.dataset.courseBlock);
      if (block === 1 || (block === 2 && approved)) return;
      addLock(link, BLOCK_MESSAGES[block]);
    });
  }

  function protectBlock2() {
    if (!/\/bloque2\//.test(window.location.pathname) || isBlock1Approved()) return;
    document.body.innerHTML = "";
    const main = document.createElement("main");
    main.className = "cf-panel cf-access-guard";
    main.setAttribute("aria-labelledby", "blocked-title");
    const blockPrefix = /\/bloque2\/(?:alumno|recursos)\//.test(window.location.pathname) ? "../../" : "../";
    main.innerHTML = '<span class="cf-chip cf-chip--warning">🔒 Acceso protegido</span><h1 id="blocked-title">Bloque 2 bloqueado</h1><p>Para acceder, primero debes superar el test formativo del Bloque 1.</p><div class="cf-access-guard__actions"><a class="cf-button cf-button--primary" href="' + blockPrefix + 'bloque1/inicio.html">Volver al Bloque 1</a><a class="cf-button cf-button--secondary" href="' + blockPrefix + 'bloque1/recursos/test/index.html">Ir al test del Bloque 1</a></div>';
    document.body.appendChild(main);
  }

  window.CourseProgress = { STORAGE_KEY, PASS_MARK, isBlock1Approved, recordTestResult, updateNavigation };
  document.addEventListener("DOMContentLoaded", function () {
    updateNavigation();
    protectBlock2();
  });
}());
