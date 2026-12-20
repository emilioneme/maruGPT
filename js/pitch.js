// ===================================================================
//  MaruEmergencia — Shark Tank Pitch (modo presentación)
// ===================================================================
//  Cada diapositiva es una función que regresa HTML.
//  Los elementos con class="a" aparecen animados (usa style="--d:N"
//  para escalonarlos). Para editar el pitch, cambia los textos aquí.
// ===================================================================
(function () {
  const W = 1280, H = 720;

  const LINK = "https://www.emilioneme.com/maruGPT/";
  const LINK_TEXT = "www.emilioneme.com/maruGPT/";

  const SLIDES = [
    // 1. Portada
    () => `
      <div class="ps ps-cover">
        <div class="kicker a">🦈 SHARK TANK NEXTLALPAN</div>
        <h1 class="cover-title a" style="--d:1"><span class="pg">MaruEmergencia</span> <span class="siren">🚨</span></h1>
        <p class="cover-sub a" style="--d:2">Un producto para Maru, y para todos a los que nos hace falta una Maru.</p>
      </div>`,

    // 2. Hola Sharks + meme
    () => `
      <div class="ps ps-split">
        <div class="split-text">
          <h2 class="a">Hola, Sharks. 👋</h2>
          <p class="lead a" style="--d:1">Hoy vengo por <b class="pg">TODOS sus regalos</b>, a cambio del <b class="pg">100%</b> de la siguiente dinámica familiar.</p>
        </div>
        <div class="meme a" style="--d:2">
          <img src="img/sorprendidos.jpg" alt="Caras de sorprendidos" onerror="this.remove()" />
          <div class="meme-fallback"><span>😱</span><span>😲</span><span>🤯</span><span>😳</span></div>
          <div class="meme-cap">LOS SHARKS AHORITA:</div>
        </div>
      </div>`,

    // 3. Sí, escucharon bien
    () => `
      <div class="ps ps-center">
        <p class="ask-small a">Sí, escucharon bien…</p>
        <div class="mega a" style="--d:1"><span class="pg">100%</span></div>
        <h2 class="a" style="--d:2">de la próxima Navidad. 🎄</h2>
        <p class="lead a" style="--d:3">Esto es porque les vengo a presentar <b>un producto increíble.</b></p>
      </div>`,

    // 4. ¿Quién es Maru?
    () => `
      <div class="ps">
        <div class="tag a">PRIMERO QUE NADA…</div>
        <h2 class="a" style="--d:1">¿Quién es Maru?</h2>
        <div class="roles">
          ${[["👩‍👧‍👦", "Mamá"], ["💑", "Esposa"], ["💼", "Business woman"], ["🎉", "Alma de la fiesta"], ["✨", "…y muchas cosas más"]]
            .map(([e, t], i) => `<span class="a" style="--d:${i + 2}">${e} ${t}</span>`).join("")}
        </div>
        <div class="trophy a" style="--d:7">
          <span>🏆</span>
          <p>Pero lo más importante, y toda la familia lo sabe:<br/>es la <b class="pg">Number 1 Planner</b> de dinámicas familiares.</p>
        </div>
      </div>`,

    // 5. El problema
    () => `
      <div class="ps">
        <div class="tag a">EL PROBLEMA</div>
        <h2 class="a" style="--d:1">¿Qué haríamos sin una Maru? 😰</h2>
        <p class="lead a" style="--d:2">¿Qué pasa si nuestra Number 1 Planner…</p>
        <div class="grid3">
          ${[["🤒", "…se enferma?"], ["😴", "…está cansada?"], ["📋", "…está ocupada con sus otras 100 obligaciones?"]]
            .map(([e, t], i) => `<div class="card a" style="--d:${i + 3}"><span>${e}</span><b>${t}</b></div>`).join("")}
        </div>
      </div>`,

    // 6. Les presento
    () => `
      <div class="ps ps-center ps-reveal">
        <p class="ask-small a">Les presento…</p>
        <div class="reveal-siren a" style="--d:2">🚨</div>
        <h1 class="reveal-title a" style="--d:3"><span class="pg">MaruEmergencia</span></h1>
        <p class="sub a" style="--d:4">Para cuando hace falta una Maru.</p>
      </div>`,

    // 7. Escenario
    () => `
      <div class="ps">
        <div class="tag a">IMAGÍNENSE ESTO</div>
        <div class="scenario">
          <div class="countdown a" style="--d:1"><b>3</b><small>DÍAS</small></div>
          <div class="scen-text">
            <p class="lead a" style="--d:2">Están a 3 días de un evento importantísimo:</p>
            <h2 class="a" style="--d:3">⛪ La Primera Comunión de Miguel, Tarek y Lorenzo</h2>
            <p class="lead a" style="--d:4">Pero se les olvidó por completo hacer una dinámica que haga resaltar el día.</p>
          </div>
        </div>
        <div class="yabailo a" style="--d:6">¡Ya bailó! 😱</div>
      </div>`,

    // 8. El link
    () => `
      <div class="ps ps-center">
        <p class="lead a">Pero recuerdan que tienen <b class="pg">MaruEmergencia</b> 🚨</p>
        <h2 class="a" style="--d:1">Entonces abren este link:</h2>
        <a class="big-link a" style="--d:2" href="${LINK}" target="_blank" rel="noopener">🔗 ${LINK_TEXT}</a>
        <p class="sub a" style="--d:3">(o abran el link que acabo de mandar al chat 📲)</p>
      </div>`,

    // 9. Las preguntas
    () => `
      <div class="ps">
        <div class="tag a">PASO 1</div>
        <h2 class="a" style="--d:1">Contestan las preguntas</h2>
        <p class="lead a" style="--d:2">Desde cuánta gente, hasta con cuánto budget cuentan.</p>
        <div class="qmock">
          ${(window.MAMIU_PROMPT?.PREGUNTAS || []).map((p, i) => `<div class="qm a" style="--d:${i + 3}"><span>${p.icon || "❓"}</span>${p.label}</div>`).join("")}
        </div>
      </div>`,

    // 10. La nota
    () => `
      <div class="ps">
        <div class="tag a">PASO 2</div>
        <h2 class="a" style="--d:1">Le meten una nota extra 📝</h2>
        <div class="note-card a" style="--d:2">
          <div class="note-label">📝 Notas específicas</div>
          <div class="note-text">MARU EMERGENCIA, SE ME OLVIDÓ POR COMPLETO Y ES EN TRES DÍAS. POR FAVOR HAZME UNA DINÁMICA QUE PUEDA ORGANIZAR DE AQUÍ AL DOMINGO.<i class="caret"></i></div>
        </div>
        <div class="note-btn a" style="--d:4">Crear dinámica 🎉</div>
      </div>`,

    // 11. ¡Listo!
    () => `
      <div class="ps ps-split">
        <div class="split-text">
          <div class="mega small a"><span class="pg">¡LISTO!</span></div>
          <p class="lead a" style="--d:1"><b>MaruEmergencia</b> les soluciona el problema, y de ahora en adelante <b>no se tienen que volver a preocupar.</b></p>
        </div>
        <div class="chat-mock a" style="--d:2">
          <div class="cm-head"><span>🚨</span> MaruEmergencia</div>
          <p><b>¡Tranquilo, aquí está tu plan para el domingo!</b></p>
          <ul>
            <li>✅ Dinámica lista para todas las edades</li>
            <li>✅ Materiales que consigues hoy</li>
            <li>✅ Tiempos y reglas paso a paso</li>
            <li>✅ Premios para los ganadores</li>
          </ul>
        </div>
      </div>`,

    // 12. Cierre
    () => `
      <div class="ps ps-center">
        <div class="huge-emoji a">🦈🎁</div>
        <h2 class="big a" style="--d:1">¿Qué dicen, Sharks?</h2>
        <p class="lead a" style="--d:2">¿Todos sus regalos son míos? 😏</p>
        <button class="pitch-cta a" style="--d:3" data-action="try">🚨 Probar MaruEmergencia</button>
      </div>`,
  ];

  function themeEmoji() {
    return window.MAMIU_THEMES ? window.MAMIU_THEMES.current().emoji : "💜";
  }

  // ---------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  let idx = 0;
  let onTry = null;

  function render() {
    const stage = $("pitchStage");
    stage.innerHTML = `<div class="ps-bg"><div class="b1"></div><div class="b2"></div><div class="shark">🦈</div></div>` + SLIDES[idx]();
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
