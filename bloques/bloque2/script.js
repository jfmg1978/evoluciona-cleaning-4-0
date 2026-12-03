(() => {
  const data = window.EDUSDK_BLOQUE || {};
  const perfil = data.perfil_pedagogico || "";
  const recursos = new Set(data.recursos_seleccionados || []);
  const recursosCurso = new Set(data.recursos_curso || []);
  const hasProfesor = recursos.has('profesor') || recursosCurso.has('profesor') || recursosCurso.has('profesor_plus');
  const hasRecursos = recursos.size > 0 || recursosCurso.size > 0;

  if (perfil) {
    const navAula = document.getElementById('navAula');
    const navProfesor = document.getElementById('navProfesor');
    const navRecursos = document.getElementById('navRecursos');
    if (perfil === 'PATHWAY_PRACTICO' && navAula) navAula.textContent = 'Experiencia';
    if (navProfesor && !hasProfesor) navProfesor.remove();
    if (navRecursos && !hasRecursos) navRecursos.remove();
  }

  const root = document.getElementById('slides');
  const counter = document.getElementById('slideCounter');
  const progress = document.getElementById('slideProgress');
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  const fullscreen = document.getElementById('fullscreenBtn');

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function comparativaValida(comp) {
    if (!comp || typeof comp !== 'object' || Array.isArray(comp)) return null;
    const alts = comp.alternativas;
    if (!Array.isArray(alts) || alts.length !== 2) return null;
    const ids = [];
    for (const alt of alts) {
      if (!alt || typeof alt !== 'object') return null;
      if (typeof alt.id !== 'string' || !alt.id.trim()) return null;
      if (typeof alt.titulo !== 'string' || !alt.titulo.trim()) return null;
      if ('descripcion' in alt && typeof alt.descripcion !== 'string') return null;
      ids.push(alt.id);
    }
    if (ids[0] === ids[1]) return null;
    const crits = comp.criterios;
    if (!Array.isArray(crits) || !crits.length) return null;
    for (const crit of crits) {
      if (!crit || typeof crit !== 'object') return null;
      if (typeof crit.criterio !== 'string' || !crit.criterio.trim()) return null;
      const valores = crit.valores;
      if (!valores || typeof valores !== 'object') return null;
      const claves = Object.keys(valores).sort();
      if (claves.length !== 2 || claves[0] !== ids.slice().sort()[0] || claves[1] !== ids.slice().sort()[1]) return null;
      for (const k of claves) {
        if (!valorValido(valores[k])) return null;
      }
    }
    return { alternativas: alts, criterios: crits };
  }

  function valorEvidenciaHTML(v) {
    if (typeof v === 'string') return esc(v);
    if (!v || typeof v !== 'object' || typeof v.valor !== 'string') return '';
    let h = esc(v.valor);
    if (v.estado === 'VERIFICADO' || v.estado === 'NO_VERIFICADO') {
      h += ' <span class="cf-chip cf-chip--' + (v.estado === 'VERIFICADO' ? 'success' : 'warning') + '">' + esc(v.estado) + '</span>';
    }
    if (typeof v.nota === 'string' && v.nota.trim()) h += ' ' + esc(v.nota);
    if (typeof v.fuente === 'string' && v.fuente.trim()) h += ' <span>Fuente: ' + esc(v.fuente) + '</span>';
    return h;
  }

  function valorValido(v) {
    if (typeof v === 'string') return true;
    if (!v || typeof v !== 'object' || typeof v.valor !== 'string') return false;
    if ('estado' in v && v.estado !== 'VERIFICADO' && v.estado !== 'NO_VERIFICADO') return false;
    if ('nota' in v && typeof v.nota !== 'string') return false;
    if ('fuente' in v && typeof v.fuente !== 'string') return false;
    return true;
  }

  function comparativaHTML(comp) {
    const ok = comparativaValida(comp);
    if (!ok) return '';
    const alts = ok.alternativas.map(alt => `
      <article class="cf-compare__alt">
        <h4 class="cf-compare__alt-title">${esc(alt.titulo)}</h4>
        ${alt.descripcion ? `<p class="cf-compare__alt-desc">${esc(alt.descripcion)}</p>` : ''}
      </article>`).join('');
    const crits = ok.criterios.map(crit => {
      const [a, b] = ok.alternativas;
      return `
      <div class="cf-compare__criterion">
        <dt class="cf-compare__criterion-name">${esc(crit.criterio)}</dt>
        <dd class="cf-compare__value"><strong>${esc(a.titulo)}:</strong> ${valorEvidenciaHTML(crit.valores[a.id])}</dd>
        <dd class="cf-compare__value"><strong>${esc(b.titulo)}:</strong> ${valorEvidenciaHTML(crit.valores[b.id])}</dd>
      </div>`;
    }).join('');
    return `
    <section class="cf-compare" aria-label="${esc(comp.titulo || 'Comparativa')}">
      ${comp.titulo ? `<h3 class="cf-compare__title">${esc(comp.titulo)}</h3>` : ''}
      <div class="cf-compare__grid">${alts}
      </div>
      <dl class="cf-compare__criteria">${crits}
      </dl>
    </section>`;
  }

  function decisionValida(dec) {
    if (!dec || typeof dec !== 'object' || Array.isArray(dec)) return null;
    if (typeof dec.pregunta !== 'string' || !dec.pregunta.trim()) return null;
    if (typeof dec.justificacion !== 'string' || !dec.justificacion.trim()) return null;
    if ('opciones' in dec && !Array.isArray(dec.opciones)) return null;
    return dec;
  }

  function decisionHTML(dec) {
    const ok = decisionValida(dec);
    if (!ok) return '';
    const ops = Array.isArray(ok.opciones)
      ? ok.opciones.filter(o => o && typeof o === 'object' && typeof o.titulo === 'string' && o.titulo.trim())
      : [];
    return `
    <section class="cf-panel" aria-label="Decisión">
      <h3 style="margin:0 0 var(--cf-space-2);font-size:1.1rem;">${esc(ok.pregunta)}</h3>
      ${ops.length ? `<div style="display:flex;gap:var(--cf-space-2);flex-wrap:wrap;">${ops.map(o => `<span class="cf-chip cf-chip--neutral">${esc(o.titulo)}</span>`).join('')}</div>` : ''}
      <p style="color:var(--cf-color-text-muted);margin:var(--cf-space-2) 0 0;">${esc(ok.justificacion)}</p>
    </section>`;
  }

  function evidenciaValida(ev) {
    return ev && typeof ev === 'object'
      && typeof ev.dato === 'string' && ev.dato.trim()
      && (ev.estado === 'VERIFICADO' || ev.estado === 'NO_VERIFICADO');
  }

  function evidenciasHTML(evs) {
    if (!Array.isArray(evs)) return '';
    const items = evs.filter(evidenciaValida);
    if (!items.length) return '';
    return items.map(ev => `
      <aside class="cf-alert cf-alert--${ev.estado === 'VERIFICADO' ? 'info' : 'warning'}">
        <p class="cf-alert__title">${esc(ev.dato)}</p>
        <p class="cf-alert__body">Estado: ${esc(ev.estado)}${typeof ev.nota === 'string' && ev.nota.trim() ? ' · ' + esc(ev.nota) : ''}${typeof ev.fuente === 'string' && ev.fuente.trim() ? ' (Fuente: ' + esc(ev.fuente) + ')' : ''}</p>
      </aside>`).join('');
  }

  function diagnosticoHTML(componentes) {
    if (!Array.isArray(componentes) || !componentes.length) return '';
    const items = componentes.filter(item => typeof item === 'string' && item.trim());
    if (!items.length) return '';
    return `
      <section class="microphase-diagnostic" data-microphase-diagnostic aria-labelledby="diagnostic-title">
        <h3 id="diagnostic-title">Marca tu punto de partida</h3>
        <p>Elige una opción por palabra. No hay respuestas correctas ni se guarda ni califica este diagnóstico.</p>
        <div class="diagnostic-grid">
          ${items.map((item, index) => `
            <fieldset class="diagnostic-card">
              <legend>${index + 1}. ${esc(item)}</legend>
              <div class="diagnostic-options">
                <button class="cf-button cf-button--secondary" type="button" data-diagnostic-state="reconozco" aria-pressed="false">Lo reconozco</button>
                <button class="cf-button cf-button--secondary" type="button" data-diagnostic-state="dudas" aria-pressed="false">Tengo dudas</button>
                <button class="cf-button cf-button--secondary" type="button" data-diagnostic-state="desconozco" aria-pressed="false">No lo conozco</button>
              </div>
            </fieldset>
          `).join('')}
        </div>
        <p class="diagnostic-summary" role="status" aria-live="polite">Aún no has marcado ninguna palabra.</p>
        <button class="cf-button cf-button--secondary" type="button" data-diagnostic-reset>Reiniciar diagnóstico</button>
        <p class="cf-alert cf-alert--info">Estas palabras sirven para explorar ideas previas; no identifican un modelo concreto ni verifican la función de cada componente.</p>
      </section>
    `;
  }

  if (perfil === 'PATHWAY_PRACTICO') {
    const pw = data.pathway || {};
    const layout = document.querySelector('.aula-layout');
    if (layout) {
      const isCierre = pw.es_cierre;
      const isAmp = pw.es_ampliacion;
      const microfase = data.microfase_pendiente_revision && data.microfase ? data.microfase : {};
      const observable = microfase.resultado_observable || pw.resultado_observable || data.resultado_observable || '';
      const comprobacion = microfase.comprobacion || pw.comprobacion || data.comprobacion || '';
      const siguiente = data.microfase_pendiente_revision ? null : pw.siguiente_unidad;
      const siguienteTitulo = pw.siguiente_titulo || 'Siguiente experiencia';
      const anterior = pw.anterior_unidad;
      const anteriorTitulo = pw.anterior_titulo || 'Experiencia anterior';
      const steps = Array.isArray(data.slides) && data.slides.length ? data.slides : [
        { titulo: data.bloque || 'Identificación de componentes: sensores, actuadores, batería, carga, ruedas, depósitos, avisos y mantenimiento básico', objetivo: 'Paso guiado de la experiencia practica.' }
      ];
      const hasGuia = recursos.has('guia_rapida');
      const hasTest = recursos.has('test') || recursos.has('mini_test');
      const testQuestions = Array.isArray(data.test) ? data.test : [];

      layout.innerHTML = `
        <article class="cf-panel" style="display:grid;gap:var(--cf-space-4);width:100%;">
          <header style="border-bottom:var(--cf-border-width) solid var(--cf-color-border);padding-bottom:var(--cf-space-3);">
            <span class="cf-chip cf-chip--accent">${isCierre ? 'Proyecto final' : (isAmp ? 'Ampliacion' : 'Experiencia practica')}</span>
            <h1 style="margin:var(--cf-space-2) 0;font-size:clamp(1.8rem, 4vw, 2.6rem);">${esc(data.bloque || 'Identificación de componentes: sensores, actuadores, batería, carga, ruedas, depósitos, avisos y mantenimiento básico')}</h1>
            <p style="color:var(--cf-color-text-muted);font-size:1.05rem;line-height:1.5;margin:0;">${esc(data.descripcion || 'Recorrido practico de aprendizaje basado en capacidades y resultados observables.')}</p>
          </header>

          <section class="cf-panel" style="background:var(--cf-color-surface-muted);">
            <h2 style="margin:0 0 var(--cf-space-2);font-size:1.15rem;">Que voy a conseguir</h2>
            <p style="margin:0 0 var(--cf-space-2);font-weight:600;">${esc(observable || 'Completar la practica y generar el resultado observable esperado.')}</p>
            ${comprobacion ? `<p style="color:var(--cf-color-text-muted);margin:0;font-size:.92rem;"><strong>Comprobacion de exito:</strong> ${esc(comprobacion)}</p>` : ''}
          </section>

          <section style="display:grid;gap:var(--cf-space-3);">
            <h2 style="margin:0;font-size:1.2rem;">Accion y practica guiada</h2>
            <div style="display:grid;gap:var(--cf-space-3);">
              ${steps.map((step, idx) => `
                <div class="cf-card" style="padding:var(--cf-space-3);">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <span class="cf-chip cf-chip--neutral">Paso ${idx + 1}</span>
                    <h3 style="margin:0;font-size:1.05rem;">${esc(step.titulo || `Paso ${idx + 1}`)}</h3>
                  </div>
                  <p style="color:var(--cf-color-text-muted);margin:0 0 var(--cf-space-2);">${esc(step.objetivo || step.descripcion || 'Realizar la accion propuesta.')}</p>
                  ${Array.isArray(step.preguntas) && step.preguntas.length ? `<ul class="microphase-prompts">${step.preguntas.map(question => `<li>${esc(question)}</li>`).join('')}</ul>` : ''}
                  ${diagnosticoHTML(step.diagnostico_componentes)}
                  ${step.ejemplo ? `<pre class="cf-code-block" style="background:var(--cf-color-surface);padding:10px;border-radius:var(--cf-radius-sm);overflow-x:auto;"><code>${esc(step.ejemplo)}</code></pre>` : ''}
                  ${step.reto ? `<p style="margin:6px 0 0;font-size:.9rem;color:var(--cf-color-accent);"><strong>Mini-reto:</strong> ${esc(step.reto)}</p>` : ''}
                  ${comparativaHTML(step.comparativa)}
                  ${decisionHTML(step.decision)}
                  ${evidenciasHTML(step.evidencias)}
                </div>
              `).join('')}
            </div>
          </section>

          ${hasGuia ? `
            <section class="cf-panel" style="border-left:4px solid var(--cf-color-accent);">
              <span class="cf-chip cf-chip--accent">Guia rapida</span>
              <h2 style="margin:6px 0 var(--cf-space-2);font-size:1.1rem;">Chuleta de apoyo</h2>
              <p style="color:var(--cf-color-text-muted);margin:0;">Referencia rapida y modificadores para la realizacion de esta experiencia.</p>
            </section>
          ` : ''}

          ${hasTest ? `
            <section class="cf-panel" id="expTestSection" style="border-left:4px solid var(--cf-color-success);">
              <span class="cf-chip cf-chip--success">Autocomprobacion</span>
              <h2 style="margin:6px 0 var(--cf-space-2);font-size:1.1rem;">Comprueba tus conceptos</h2>
              <div id="testContainer" style="display:grid;gap:var(--cf-space-3);">
                ${testQuestions.length > 0 ? testQuestions.map((q, qi) => `
                  <div class="cf-card" style="padding:12px;">
                    <p style="margin:0 0 8px;font-weight:600;">${qi + 1}. ${esc(q.pregunta)}</p>
                    <div class="opts" style="display:flex;flex-direction:column;gap:6px;">
                      ${(q.opciones || []).map((opt, oi) => `<button class="cf-button cf-button--secondary opt" type="button" data-q="${qi}" data-o="${oi}" style="text-align:left;justify-content:flex-start;">${esc(opt)}</button>`).join('')}
                    </div>
                  </div>
                `).join('') : '<p style="color:var(--cf-color-text-muted);margin:0;">Test activado para esta experiencia.</p>'}
              </div>
            </section>
          ` : ''}

          <section class="cf-alert cf-alert--info">
            <strong>Plan B:</strong> Si surge alguna dificultad técnica o bloqueo con el entorno, revisa la comprobación paso a paso o consulta con el formador antes de continuar.
          </section>

          <footer style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--cf-space-3);padding-top:var(--cf-space-3);border-top:var(--cf-border-width) solid var(--cf-color-border);">
            <div>
              ${anterior ? `<a class="cf-button cf-button--secondary" href="../${anterior}/index.html">← Anterior: ${anteriorTitulo}</a>` : '<a class="cf-button cf-button--secondary" href="inicio.html">← Volver al inicio</a>'}
            </div>
            <div>
              ${siguiente ? `<a class="cf-button cf-button--primary" href="../${siguiente}/index.html" style="padding:10px 20px;font-weight:700;">Continuar: ${siguienteTitulo} →</a>` : (isCierre ? `<span class="cf-chip cf-chip--success">¡Recorrido principal completado!</span>` : '')}
            </div>
          </footer>
        </article>
      `;

      const diagnostic = layout.querySelector('[data-microphase-diagnostic]');
      if (diagnostic) {
        const summary = diagnostic.querySelector('.diagnostic-summary');
        const componentCount = diagnostic.querySelectorAll('.diagnostic-card').length;
        diagnostic.addEventListener('click', event => {
          const button = event.target.closest('button');
          if (!button || !diagnostic.contains(button)) return;

          if (button.hasAttribute('data-diagnostic-reset')) {
            diagnostic.querySelectorAll('[data-diagnostic-state]').forEach(option => {
              option.setAttribute('aria-pressed', 'false');
              option.classList.remove('cf-button--primary');
            });
            summary.textContent = 'Aún no has marcado ninguna palabra.';
            return;
          }

          const state = button.dataset.diagnosticState;
          if (!state) return;
          const card = button.closest('.diagnostic-card');
          card.querySelectorAll('[data-diagnostic-state]').forEach(option => {
            const selected = option === button;
            option.setAttribute('aria-pressed', String(selected));
            option.classList.toggle('cf-button--primary', selected);
          });

          const totals = { reconozco: 0, dudas: 0, desconozco: 0 };
          diagnostic.querySelectorAll('.diagnostic-card [aria-pressed="true"]').forEach(option => {
            totals[option.dataset.diagnosticState]++;
          });
          const answered = totals.reconozco + totals.dudas + totals.desconozco;
          summary.textContent = `${answered} de ${componentCount} palabras marcadas · ${totals.reconozco} reconocidas · ${totals.dudas} con dudas · ${totals.desconozco} por descubrir.`;
        });
      }

      if (hasTest && testQuestions.length > 0) {
        layout.querySelectorAll('.opt').forEach(btn => {
          btn.addEventListener('click', () => {
            const qi = btn.dataset.q;
            const oi = Number(btn.dataset.o);
            layout.querySelectorAll(`.opt[data-q="${qi}"]`).forEach(b => b.classList.remove('cf-button--primary'));
            const q = testQuestions[qi];
            if (oi === q.correcta) {
              btn.classList.add('cf-button--primary');
            }
          });
        });
      }
      return;
    }
  }

  // Legacy & CERTIFICACION slide player
  const slides = Array.isArray(data.slides) && data.slides.length
    ? data.slides
    : [{ titulo: data.bloque || 'Identificación de componentes: sensores, actuadores, batería, carga, ruedas, depósitos, avisos y mantenimiento básico', objetivo: 'Contenido pendiente de generar.' }];

  let index = 0;

  function renderSlides() {
    if (!root) return;
    root.innerHTML = slides.map((slide, i) => `
      <section class="slide ${i === index ? 'active' : ''}" aria-hidden="${i === index ? 'false' : 'true'}">
        <span class="cf-chip cf-chip--accent">Pantalla ${i + 1}</span>
        <h1>${esc(slide.titulo || slide.title || `Pantalla ${i + 1}`)}</h1>
        <p>${esc(slide.objetivo || slide.descripcion || slide.summary || '')}</p>
        ${comparativaHTML(slide.comparativa)}
        ${decisionHTML(slide.decision)}
        ${evidenciasHTML(slide.evidencias)}
      </section>
    `).join('');
    if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    if (progress) progress.style.width = `${Math.round(((index + 1) / slides.length) * 100)}%`;
    if (prev) prev.disabled = index === 0;
    if (next) next.textContent = index === slides.length - 1 ? 'Finalizar' : 'Siguiente';
  }

  function move(delta) {
    index = Math.min(slides.length - 1, Math.max(0, index + delta));
    renderSlides();
  }

  if (prev) prev.addEventListener('click', () => move(-1));
  if (next) next.addEventListener('click', () => {
    if (index < slides.length - 1) move(1);
  });
  if (fullscreen) fullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  });

  renderSlides();
})();
