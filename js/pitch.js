// ===================================================================
//  MariaEmergencias — Shark Tank Pitch (modo presentación)
// ===================================================================
//  Cada diapositiva es una función que regresa HTML.
//  Los elementos con class="a" aparecen animados (usa style="--d:N"
//  para escalonarlos). Para editar el pitch, cambia los textos aquí.
// ===================================================================
(function () {
  const W = 1280, H = 720;

  const LINK = "https://www.emilioneme.com/maruGPT/";
  const LINK_TEXT = "www.emilioneme.com/maruGPT/";

  // Fotos de "¿Quién es Mamiu?": [archivo en assets/pitch, título, encuadre]
  const ROLES = [
    ["mama", "Mamá", "50% 20%"],
    ["esposa", "Esposa", "100% 30%"],
    ["hermana", "Hija, Hermana y Prima", "50% 20%"],
    ["business-woman", "Business woman", "50% 5%"],
    ["fiesta", "Alma de la fiesta", "50% 25%"],
  ];

  // Ejemplo del chat de hoy (se usa en "¡Listo!" y en "¿Por qué esta inversión?")
  const chatMock = (d) => `
        <div class="chat-mock a" style="--d:${d}">
          <div class="cm-head"><span class="logo-img"></span> MariaEmergencias</div>
          <p><b>¡Tranquilo, aquí está tu plan para el domingo!</b></p>
          <ul>
            <li>Dinámica lista para todas las edades</li>
            <li>Materiales que consigues hoy</li>
            <li>Tiempos y reglas paso a paso</li>
            <li>Premios para los ganadores</li>
          </ul>
        </div>`;

  const SLIDES = [
    // 1. Portada
    () => `
      <div class="ps ps-center ps-intro">
        <h1 class="giant a">¡Hola, Sharks!</h1>
        <p class="giant-sub a" style="--d:6">Les presento</p>
        <h1 class="giant a" style="--d:9"><span class="pg">¡MariaEmergencias!</span></h1>
        <div class="slide-logo cover logo-img a" style="--d:13"></div>
      </div>`,

    // 2. ¿Quién es Mamiu? (las fotos aparecen una por una)
    () => `
      <div class="ps ps-who">
        <div class="tag a">PRIMERO QUE NADA…</div>
        <h2 class="a" style="--d:1">¿Quién es Mamiu?</h2>
        <div class="who">
          ${ROLES.map(([img, t, pos], i) => `<figure class="a" style="--d:${8 + i * 8}"><img src="assets/pitch/${img}.jpg" alt="" style="object-position:${pos}" /><figcaption>${t}</figcaption></figure>`).join("")}
        </div>
      </div>`,

    // 3. Pero… (con suspenso)
    () => `
      <div class="ps ps-center">
        <div class="mega pero a">Pero…</div>
        <p class="mas a" style="--d:15">lo más importante de todo es que es nuestra</p>
        <h2 class="punch a" style="--d:32"><span class="pg">NUMBER 1 PLANNER</span></h2>
      </div>`,

    // 4. El problema
    () => `
      <div class="ps">
        <div class="tag a">EL PROBLEMA</div>
        <h2 class="long a" style="--d:1">¿Se han preguntado qué pasaría si no tuviéramos a Mamiu?</h2>
        <div class="problems">
          ${["¿Se enfermó?", "¿Está de vacaciones en Japón?", "¿Poncho, Omar, Tufic, Susana o Andre no están alcanzando sus KPIs?"]
            .map((t, i) => `<div class="card a" style="--d:${i * 4 + 3}"><b>${t}</b></div>`).join("")}
          <div class="card common a" style="--d:20">
            <img src="assets/pitch/cruda.jpg" alt="" />
            <small>o…</small>
            <b>¿ESTÁ CRUDÍSIMA?</b>
          </div>
        </div>
      </div>`,

    // 5. Entra: MariaEmergencias
    () => `
      <div class="ps ps-center ps-intro">
        <p class="giant-sub entra a">Entra:</p>
        <div class="slide-logo big logo-img a" style="--d:3"></div>
        <h1 class="reveal-title a" style="--d:10"><span class="pg">MariaEmergencias</span></h1>
        <p class="reveal-sub a" style="--d:16"><b>Ya nunca más se van a tener que preocupar en su vida.</b></p>
      </div>`,

    // 6. Escenario
    () => `
      <div class="ps ps-scen">
        <div class="tag a">IMAGÍNENSE ESTO</div>
        <div class="scenario">
          <div class="countdown a" style="--d:1"><b>3</b><small>DÍAS</small></div>
          <div class="scen-text">
            <p class="lead a" style="--d:2">Están a 3 días de un evento importantísimo:</p>
            <h2 class="a" style="--d:5">La Primera Comunión de Miguel, Tarek y Lorenzo</h2>
          </div>
        </div>
        <img class="scen-photo a" style="--d:9" src="assets/pitch/primera-comunion.jpg" alt="Miguel, Tarek y Lorenzo" />
      </div>`,

    // 7. Pero estabas muy ocupado/a
    () => `
      <div class="ps">
        <div class="tag a">PERO…</div>
        <h2 class="a" style="--d:1">Estabas muy ocupado/a con:</h2>
        <div class="busy">
          ${["los invitados", "las mesas", "la barra de dulces", "la comida"]
            .map((t, i) => `<div class="card a" style="--d:${i * 5 + 5}"><b>${t}</b></div>`).join("")}
        </div>
        <div class="lice a" style="--d:30">
          <p>Aparte, tienes el presentimiento de que <b>Joach y Alonso tienen piojos</b>, porque se rascan mucho la cabeza.</p>
        </div>
        <div class="yabailo a" style="--d:44">¡Ya bailó!</div>
      </div>`,

    // 8. Pero recuerda que tienes a MARIA EMERGENCIAS
    () => `
      <div class="ps ps-center ps-remember">
        <p class="lead a">No tienes tiempo para curarles los piojos y estás muy estresada…</p>
        <p class="ask-small a" style="--d:12">Pero recuerda que tienes a</p>
        <h1 class="reveal-title a" style="--d:16"><span class="pg">MARIA EMERGENCIAS</span></h1>
        <div class="slide-logo logo-img a" style="--d:21"></div>
        <a class="qr-link a" style="--d:25" href="${LINK}" target="_blank" rel="noopener">${LINK_TEXT}</a>
      </div>`,

    // 9. Las preguntas
    () => `
      <div class="ps">
        <div class="tag a">PASO 1</div>
        <h2 class="a" style="--d:1">Contestan las preguntas</h2>
        <p class="lead a" style="--d:2">Desde cuánta gente, hasta con cuánto budget cuentan.</p>
        <div class="qmock">
          ${(window.MAMIU_PROMPT?.PREGUNTAS || []).map((p, i) => `<div class="qm a" style="--d:${i + 3}"><span>${i + 1}</span>${p.label}</div>`).join("")}
        </div>
      </div>`,

    // 10. La nota
    () => `
      <div class="ps">
        <div class="tag a">PASO 2</div>
        <h2 class="a" style="--d:1">Le meten una nota extra</h2>
        <div class="note-card a" style="--d:2">
          <div class="note-label">Notas específicas</div>
          <div class="note-text">MARIA EMERGENCIAS, SE ME OLVIDÓ POR COMPLETO Y ES EN TRES DÍAS. POR FAVOR HAZME UNA DINÁMICA QUE PUEDA ORGANIZAR DE AQUÍ AL DOMINGO.<i class="caret"></i></div>
        </div>
        <div class="note-btn a" style="--d:4">Crear dinámica</div>
      </div>`,

    // 11. ¡Listo!
    () => `
      <div class="ps ps-split">
        <div class="split-text">
          <div class="mega small a"><span class="pg">¡LISTO!</span></div>
          <p class="lead a" style="--d:1"><b>MariaEmergencias</b> les soluciona el problema, y de ahora en adelante <b>no se tienen que volver a preocupar.</b></p>
        </div>
        ${chatMock(2)}
      </div>`,

    // 12. MariaEmergencias otra vez
    () => `
      <div class="ps ps-center">
        <h1 class="reveal-title a"><span class="pg">MariaEmergencias</span></h1>
        <p class="reveal-sub a" style="--d:5">Para cuando les hace falta una Mamiu…</p>
        <p class="reveal-sub a" style="--d:12"><b>o Mamiu está muy cruda.</b></p>
        <img class="party a" style="--d:18" src="assets/pitch/cruda.jpg" alt="Mamiu cruda" />
      </div>`,

    // 13. La inversión
    () => `
      <div class="ps ps-center">
        <p class="ask-small a">Hoy vengo por una pequeña inversión de</p>
        <div class="mega cien a" style="--d:6"><span class="pg">100 millones</span></div>
        <p class="lead a" style="--d:12">por el <b class="pct pg">10%</b> de <b>MariaEmergencias</b>.</p>
      </div>`,

    // 14. ¿Por qué esta inversión?
    () => `
      <div class="ps ps-future">
        <div class="tag a">EL FUTURO</div>
        <h2 class="a" style="--d:1">¿Por qué esta inversión?</h2>
        <div class="future">
          ${chatMock(3)}
          <div class="future-arrow a" style="--d:8">→</div>
          <div class="wa a" style="--d:11">
            <div class="wa-head"><span class="wa-group">F</span><p><b>Familia</b><small>Mamá, Papá, Tía, Primos, MariaEmergencias</small></p></div>
            <div class="wa-body">
              <div class="wa-msg a" style="--d:16"><b>MariaEmergencias</b>Familia, faltan 3 personas por llenar su wishlist de Secret Santa.<time>10:02</time></div>
              <div class="wa-msg out a" style="--d:23">Ya voy, ya voy<time>10:04</time></div>
              <div class="wa-msg a" style="--d:30"><b>MariaEmergencias</b>También les preparé la dinámica de Navidad. ¿Se las cuento?<time>10:05</time></div>
            </div>
          </div>
        </div>
        <p class="future-note a" style="--d:38">Con su dinero, el día de mañana <b>ni siquiera le tendremos que escribir</b> a MariaEmergencias: simplemente estará en nuestros chats, trabajando constantemente.</p>
      </div>`,

    // 15. Cierre
    () => `
      <div class="ps ps-center">
        <h1 class="giant a">¿Qué dicen, Sharks?</h1>
        <h2 class="big a" style="--d:8"><span class="pg">¿Se unen?</span></h2>
        <button class="pitch-cta a" style="--d:12" data-action="try">Probar MariaEmergencias</button>
        <img class="qr a" style="--d:16" src="assets/pitch/qr.svg" alt="Código QR de ${LINK_TEXT}" />
      </div>`,
  ];

  // ---------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  let idx = 0;
  let onTry = null;

  function render() {
    const stage = $("pitchStage");
    stage.innerHTML = SLIDES[idx]();
    $("pitchCount").textContent = `${idx + 1} / ${SLIDES.length}`;
    $("pitchPrev").disabled = idx === 0;
    $("pitchNext").disabled = idx === SLIDES.length - 1;
    $("pitchDots").querySelectorAll("button").forEach((d, i) => d.classList.toggle("on", i === idx));
    const cta = stage.querySelector('[data-action="try"]');
    if (cta) cta.addEventListener("click", () => { close(); onTry && onTry(); });
  }

  // Celular / pantalla chica: controles flotantes y toques en los lados
  const COMPACT = "(max-width: 900px), (max-height: 520px)";
  const isCompact = () => window.matchMedia(COMPACT).matches;
  const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

  function fit() {
    const wrap = $("pitchStageWrap");
    const s = Math.min(wrap.clientWidth / W, wrap.clientHeight / H);
    $("pitchStage").style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function go(n) {
    const next = Math.max(0, Math.min(SLIDES.length - 1, n));
    if (next === idx) return;
    idx = next;
    render();
  }

  function open(startAt = 0) {
    idx = startAt;
    // Precargar las fotos para que no aparezcan a medias
    [...ROLES.map((r) => r[0]), "cruda", "primera-comunion"].forEach((n) => { new Image().src = `assets/pitch/${n}.jpg`; });
    const dots = $("pitchDots");
    dots.innerHTML = SLIDES.map((_, i) => `<button aria-label="Diapositiva ${i + 1}"></button>`).join("");
    dots.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => go(i)));
    $("pitch").classList.remove("hidden");
    render();
    fit();
    if (!isTouch()) $("pitchNext").focus();

    // En celular: pantalla completa y girar a horizontal (donde el navegador lo permita)
    if (isTouch()) {
      const el = $("pitch");
      const lock = () => screen.orientation?.lock?.("landscape").catch(() => {});
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().then(lock).catch(() => {});
      } else lock();
    }
  }

  function close() {
    $("pitch").classList.add("hidden");
    try { screen.orientation?.unlock?.(); } catch {}
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  function isOpen() { return !$("pitch").classList.contains("hidden"); }

  function init(opts = {}) {
    onTry = opts.onTry;
    $("pitchPrev").addEventListener("click", () => go(idx - 1));
    $("pitchNext").addEventListener("click", () => go(idx + 1));
    $("pitchClose").addEventListener("click", close);
    $("pitchFull").addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else $("pitch").requestFullscreen?.().catch(() => {});
    });
    window.addEventListener("resize", () => isOpen() && fit());
    window.addEventListener("orientationchange", () => isOpen() && setTimeout(fit, 150));
    document.addEventListener("fullscreenchange", () => isOpen() && setTimeout(fit, 50));
    document.addEventListener("mamiu:theme", () => isOpen() && render());

    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(idx + 1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(idx - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SLIDES.length - 1);
      else if (e.key === "Escape" && !document.fullscreenElement) close();
      else if (e.key === "f" || e.key === "F") $("pitchFull").click();
    });

    // Tocar el lado izquierdo/derecho de la diapositiva (celular)
    $("pitchStageWrap").addEventListener("click", (e) => {
      if (!isCompact() || e.target.closest("a, button")) return;
      const r = $("pitchStageWrap").getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      if (x < 0.3) go(idx - 1);
      else if (x > 0.7) go(idx + 1);
    });

    // Deslizar en celular
    let x0 = null;
    $("pitchStageWrap").addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    $("pitchStageWrap").addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  window.MAMIU_PITCH = { init, open, close, isOpen };
})();
