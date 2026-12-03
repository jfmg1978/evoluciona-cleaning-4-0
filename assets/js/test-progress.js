(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    if (!event.target.closest("#correct") || !window.CourseProgress) return;
    const all = document.querySelector('[data-filter="todas"]');
    if (all && !all.classList.contains("active")) all.click();
    window.setTimeout(function () {
      const result = document.getElementById("result");
      const match = result && result.textContent.match(/Resultado:\s*(\d+)\s*\/\s*(\d+)/);
      if (!match) return;
      const correct = Number(match[1]);
      const total = Number(match[2]);
      const outcome = window.CourseProgress.recordTestResult(correct, total);
      if (outcome.passed) {
        result.innerHTML = '<p class="test-success" role="status"><strong>Bloque 1 superado. Has desbloqueado el Bloque 2.</strong></p><a class="cf-button cf-button--primary" href="../../../bloque2/inicio.html">Continuar al Bloque 2</a>';
      } else {
        result.innerHTML = '<p class="test-retry" role="status">Necesitas al menos ' + outcome.minimum + ' respuestas correctas para superar el bloque. Revisa las explicaciones y vuelve a intentarlo.</p>';
      }
    }, 0);
  }, true);
}());
