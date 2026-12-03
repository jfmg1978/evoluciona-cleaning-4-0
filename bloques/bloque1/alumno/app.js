(() => {
  const data = window.EDUSDK_BLOQUE || {};
  const main = document.getElementById('main');
  const tabs = document.querySelectorAll('[data-view]');
  const tabsNav = document.querySelector('.student-tabs');
  const perfil = data.perfil_pedagogico || "";
  const selectedResources = new Set(data.recursos_seleccionados || []);
  const recursosCurso = new Set(data.recursos_curso || []);
  const isLegacy = !perfil;
  const hasProfesor = selectedResources.has('profesor') || recursosCurso.has('profesor') || recursosCurso.has('profesor_plus');
  const hasRecursos = selectedResources.size > 0 || recursosCurso.size > 0;

  if (perfil) {
    const navAula = document.getElementById('navAula');
    const navProfesor = document.getElementById('navProfesor');
    const navRecursos = document.getElementById('navRecursos');
    if (perfil === 'PATHWAY_PRACTICO' && navAula) navAula.textContent = 'Experiencia';
    if (navProfesor && !hasProfesor) navProfesor.remove();
    if (navRecursos && !hasRecursos) navRecursos.remove();
  }

  function isAvailable(view) {
    if (isLegacy) return true;
    if (view === 'ficha') return true;
    if (view === 'flash') return selectedResources.has('flashcards');
    if (view === 'casos') return selectedResources.has('casos');
    if (view === 'test') return selectedResources.has('test') || selectedResources.has('mini_test');
    if (view === 'mapa') return selectedResources.has('mapa_mental');
    return false;
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function setActive(view) {
    tabs.forEach(tab => {
      tab.setAttribute('aria-selected', String(tab.dataset.view === view));
    });
  }

  function ficha() {
    setActive('ficha');
    if (perfil === 'PATHWAY_PRACTICO') {
      const pw = data.pathway || {};
      const isCierre = pw.es_cierre;
      const isAmp = pw.es_ampliacion;
      const observable = pw.resultado_observable || data.resultado_observable || '';
      const comprobacion = pw.comprobacion || data.comprobacion || '';
      const siguiente = pw.siguiente_unidad;
      const siguienteTitulo = pw.siguiente_titulo || 'Siguiente experiencia';
      const anterior = pw.anterior_unidad;
      const anteriorTitulo = pw.anterior_titulo || 'Experiencia anterior';
      const hasGuia = selectedResources.has('guia_rapida');
      const hasTest = selectedResources.has('test') || selectedResources.has('mini_test');
      const testQuestions = Array.isArray(data.test) ? data.test : [];

      main.innerHTML = `
        <article class="cf-panel" style="display:grid;gap:var(--cf-space-4);">
          <header>
            <span class="cf-chip cf-chip--accent">${isCierre ? 'Proyecto final' : (isAmp ? 'Ampliacion' : 'Experiencia practica')}</span>
            <h1 style="margin:var(--cf-space-2) 0;font-size:clamp(1.6rem, 3.5vw, 2.4rem);">${esc(data.bloque || 'Robótica auxiliar en limpieza: usos, límites y supervisión humana')}</h1>
            <p style="color:var(--cf-color-text-muted);margin:0;font-size:1.05rem;">${esc(data.descripcion || 'Ficha de seguimiento de la experiencia practica.')}</p>
          </header>

          <section class="cf-panel" style="background:var(--cf-color-surface-muted);">
            <h2 style="margin:0 0 var(--cf-space-2);font-size:1.1rem;">Resultado observable esperado</h2>
            <p style="margin:0 0 var(--cf-space-2);font-weight:600;">${esc(observable || 'Completar la practica y generar el resultado observable esperado.')}</p>
            ${comprobacion ? `<p style="color:var(--cf-color-text-muted);margin:0;font-size:.9rem;"><strong>Comprobacion:</strong> ${esc(comprobacion)}</p>` : ''}
          </section>

          ${hasGuia ? `
            <section class="cf-panel" style="border-left:4px solid var(--cf-color-accent);">
              <span class="cf-chip cf-chip--accent">Guia rapida</span>
              <h2 style="margin:6px 0 var(--cf-space-2);font-size:1.05rem;">Chuleta de apoyo</h2>
              <p style="color:var(--cf-color-text-muted);margin:0;">Referencia rapida y modificadores para la realizacion de esta experiencia.</p>
            </section>
          ` : ''}

          ${hasTest ? `
            <section class="cf-panel" id="studentTestSection" style="border-left:4px solid var(--cf-color-success);">
              <span class="cf-chip cf-chip--success">Test formativo del bloque</span>
              <h2 style="margin:6px 0 var(--cf-space-2);font-size:1.05rem;">Autocomprobacion</h2>
              ${testQuestions.length > 0 ? `
                <div style="display:grid;gap:var(--cf-space-3);">
                  ${testQuestions.map((q, qi) => `
                    <div class="cf-card" style="padding:10px;">
                      <p style="margin:0 0 6px;font-weight:600;">${qi + 1}. ${esc(q.pregunta)}</p>
                      <div style="display:flex;flex-direction:column;gap:4px;">
                        ${(q.opciones || []).map((opt, oi) => `<button class="cf-button cf-button--secondary exp-opt" type="button" data-q="${qi}" data-o="${oi}" style="text-align:left;justify-content:flex-start;">${esc(opt)}</button>`).join('')}
                      </div><p id="expFeedback-${qi}" aria-live="polite" hidden></p>
                    </div>
                  `).join('')}
                </div>
                <div style="display:flex;gap:var(--cf-space-2);flex-wrap:wrap;margin-top:var(--cf-space-3);"><button id="expCorrect" class="cf-button cf-button--primary" type="button">Corregir</button><button id="expRetry" class="cf-button cf-button--secondary" type="button">Intentar de nuevo</button></div><p id="expResult" aria-live="polite"></p>
              ` : '<p style="color:var(--cf-color-text-muted);margin:0;">Test activo para esta experiencia.</p>'}
            </section>
          ` : ''}

          <section class="cf-alert cf-alert--info">
            <strong>Plan B:</strong> En caso de dificultades con el entorno o ejecucion, consulta las instrucciones de desatasque o solicita asistencia socratica al formador.
          </section>

          <footer style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--cf-space-3);padding-top:var(--cf-space-3);border-top:var(--cf-border-width) solid var(--cf-color-border);">
            <div>
              ${anterior ? `<a class="cf-button cf-button--secondary" href="../${anterior}/alumno/index.html">← Anterior: ${anteriorTitulo}</a>` : '<a class="cf-button cf-button--secondary" href="../inicio.html">← Inicio de experiencia</a>'}
            </div>
            <div>
              ${siguiente ? `<a class="cf-button cf-button--primary" href="../${siguiente}/alumno/index.html">Continuar: ${siguienteTitulo} →</a>` : (isCierre ? `<span class="cf-chip cf-chip--success">Cierre del recorrido principal</span>` : '')}
            </div>
          </footer>
        </article>
      `;

      if (hasTest && testQuestions.length > 0) {
        const selected = {};
        main.querySelectorAll('.exp-opt').forEach(btn => btn.addEventListener('click', () => {
          const qi=btn.dataset.q; selected[qi]=Number(btn.dataset.o);
          main.querySelectorAll(`.exp-opt[data-q="${qi}"]`).forEach(b=>b.classList.remove('selected','correct','wrong'));
          btn.classList.add('selected');
        }));
        document.getElementById('expCorrect')?.addEventListener('click',()=>{
          let score=0;
          testQuestions.forEach((q,qi)=>{
            const chosen=selected[qi]; if(chosen===q.correcta)score++;
            main.querySelectorAll(`.exp-opt[data-q="${qi}"]`).forEach((b,bi)=>{b.classList.remove('selected','correct','wrong');if(bi===q.correcta)b.classList.add('correct');else if(bi===chosen)b.classList.add('wrong');});
            const f=document.getElementById(`expFeedback-${qi}`);if(f){f.hidden=false;f.textContent=`${chosen===q.correcta?'Correcta.':'Revisa la respuesta.'} ${q.explicacion||''}`;}
          });
          document.getElementById('expResult').textContent=`Resultado: ${score} / ${testQuestions.length}. Puedes revisar las explicaciones o volver a intentarlo.`;
        });
        document.getElementById('expRetry')?.addEventListener('click',()=>{
          Object.keys(selected).forEach(k=>delete selected[k]);main.querySelectorAll('.exp-opt').forEach(b=>b.classList.remove('selected','correct','wrong'));
          testQuestions.forEach((q,qi)=>{const f=document.getElementById(`expFeedback-${qi}`);if(f){f.hidden=true;f.textContent='';}});
          document.getElementById('expResult').textContent='Nuevo intento: responde las preguntas y pulsa Corregir cuando termines.';
        });
      }
      return;
    }

    main.innerHTML = `
      <section class="panel cf-panel">
        <span class="cf-chip cf-chip--accent">Ficha</span>
        <h1>${esc(data.bloque || 'Robótica auxiliar en limpieza: usos, límites y supervisión humana')}</h1>
        <p>${esc(data.descripcion || 'Resumen de trabajo pendiente de generar.')}</p>
      </section>
      <section class="panel cf-panel columns">
        <div><h2>Objetivos</h2><p>Completar con objetivos validados del bloque.</p></div>
        <div><h2>Ideas clave</h2><p>Completar con los conceptos principales.</p></div>
      </section>
    `;
  }

  function flash() {
    setActive('flash');
    const cards = Array.isArray(data.flashcards) ? data.flashcards : [];
    main.innerHTML = `
      <section class="panel cf-panel"><h1>Flashcards</h1><p>Pulsa una tarjeta para ver la respuesta.</p></section>
      <section class="flashgrid">${cards.map((card, i) => `
        <button class="flash" type="button">
          <span class="inner">
            <span class="face front">${i + 1}. ${esc(card[0] || card.pregunta || card.front)}</span>
            <span class="face back">${esc(card[1] || card.respuesta || card.back)}</span>
          </span>
        </button>
      `).join('')}</section>
    `;
    document.querySelectorAll('.flash').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
  }

  function casos() {
    setActive('casos');
    const cases = Array.isArray(data.casos) ? data.casos : [];
    main.innerHTML = cases.map((item, i) => `
      <section class="panel cf-panel case">
        <span class="cf-chip cf-chip--neutral">Caso ${i + 1}</span>
        <h2>${esc(item.titulo)}</h2>
        <p>${esc(item.situacion)}</p>
        <ul>${(item.preguntas || []).map(question => `<li>${esc(question)}</li>`).join('')}</ul>
      </section>
    `).join('');
  }

  function test() {
    setActive('test');
    const questions = Array.isArray(data.test) ? data.test : [];
    const selected = {};
    main.innerHTML = `
      <section class="panel cf-panel"><h1>Mini test</h1><p>Selecciona una respuesta por pregunta.</p></section>
      ${questions.map((question, i) => `
        <section class="panel cf-panel test-card">
          <h3>${i + 1}. ${esc(question.pregunta)}</h3>
          <div class="opts">${(question.opciones || []).map((option, j) => `<button class="opt" type="button" data-i="${i}" data-j="${j}">${esc(option)}</button>`).join('')}</div>
        </section>
      `).join('')}
      <section class="panel cf-panel"><button id="corregir" class="cf-button cf-button--primary" type="button">Corregir</button><p id="res" class="result"></p></section>
    `;
    document.querySelectorAll('.opt').forEach(option => {
      option.addEventListener('click', () => {
        document.querySelectorAll(`.opt[data-i="${option.dataset.i}"]`).forEach(item => item.classList.remove('selected'));
        option.classList.add('selected');
        selected[option.dataset.i] = Number(option.dataset.j);
      });
    });
    document.getElementById('corregir').addEventListener('click', () => {
      let score = 0;
      questions.forEach((question, i) => {
        document.querySelectorAll(`.opt[data-i="${i}"]`).forEach((option, j) => {
          option.classList.remove('correct', 'wrong');
          if (j === question.correcta) option.classList.add('correct');
          else if (selected[i] === j) option.classList.add('wrong');
        });
        if (selected[i] === question.correcta) score++;
      });
      document.getElementById('res').textContent = `Autocomprobación: ${score} / ${questions.length}. Revisa las explicaciones antes de continuar.`;
      document.getElementById('feedback').innerHTML = questions.map((question, i) => `<article class="cf-alert cf-alert--info" style="margin-top:var(--cf-space-2);"><strong>${i + 1}. ${selected[i] === question.correcta ? 'Correcta' : 'Revisa esta respuesta'}.</strong> ${esc(question.explicacion || '')}</article>`).join('');
    });
  }

  function mapa() {
    window.location.href = '../recursos/mapas/index.html';
  }

  const views = { ficha, flash, casos, test, mapa };

  if (perfil === 'PATHWAY_PRACTICO') {
    if (tabsNav) tabsNav.style.display = 'none';
  } else {
    tabs.forEach(tab => {
      if (!isAvailable(tab.dataset.view)) tab.remove();
    });
    tabs.forEach(tab => {
      tab.addEventListener('click', () => views[tab.dataset.view]?.());
    });
  }

  ficha();
})();
