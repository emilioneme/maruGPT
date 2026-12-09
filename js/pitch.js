// ===================================================================
//  MamiuGPT — Shark Tank Pitch (modo presentación)
// ===================================================================
//  Cada diapositiva es una función que regresa HTML.
//  Los elementos con class="a" aparecen animados (usa style="--d:N"
//  para escalonarlos). Para editar el pitch, cambia los textos aquí.
// ===================================================================
(function () {
  const W = 1280, H = 720;

  const SLIDES = [
    // 1. Portada
    () => `
      <div class="ps ps-cover">
        <div class="kicker a">🦈 SHARK TANK · TEMPORADA FAMILIAR</div>
        <h1 class="cover-title a" style="--d:1"><span class="pg">MamiuGPT</span></h1>
        <p class="cover-sub a" style="--d:2">Las dinámicas familiares que tu familia no sabía que necesitaba</p>
        <div class="cover-emojis a" style="--d:3">🎄 🎃 💍 👶 🎂 🎉</div>
      </div>`,

    // 2. Hola Sharks
    () => `
      <div class="ps ps-center">
        <div class="huge-emoji a">👋</div>
        <h2 class="a" style="--d:1">Hola, Sharks.</h2>
        <p class="lead a" style="--d:2">Venimos a pedirles <b class="pg">1,000,000 de abrazos</b><br/>a cambio del <b class="pg">10% de la próxima Navidad</b>.</p>
      </div>`,

    // 3. El problema
    () => `
      <div class="ps">
        <div class="tag a">EL PROBLEMA</div>
        <h2 class="a" style="--d:1">Toda reunión familiar termina igual…</h2>
        <div class="grid4">
          ${[
            ["📱", "Los primos", "pegados al celular"],
            ["🪑", "Las tías", "en su mesa de siempre"],
            ["😴", "El abuelo", "dormido a las 9 pm"],
            ["🤷", "Alguien pregunta", "“¿y ahora qué hacemos?”"],
          ].map(([e, t, s], i) => `<div class="card a" style="--d:${i + 2}"><span>${e}</span><b>${t}</b><small>${s}</small></div>`).join("")}
        </div>
        <p class="foot a" style="--d:6">Y planear algo divertido toma horas… <b>y siempre le toca a la misma persona.</b></p>
      </div>`,

    // 4. La solución
    () => `
      <div class="ps ps-center">
        <div class="tag a">LA SOLUCIÓN</div>
        <div class="sol-badge a" style="--d:1">${themeEmoji()}</div>
        <h2 class="big a" style="--d:2"><span class="pg">MamiuGPT</span></h2>
        <p class="lead a" style="--d:3">Una inteligencia artificial que diseña <b>dinámicas familiares a la medida</b>, en minutos.</p>
        <div class="pills a" style="--d:4"><span>🎯 A tu medida</span><span>🎊 Cualquier ocasión</span><span>💸 Gratis</span></div>
      </div>`,

    // 5. Cómo funciona
    () => `
      <div class="ps">
        <div class="tag a">CÓMO FUNCIONA</div>
        <h2 class="a" style="--d:1">De cero a dinámica en 3 pasos</h2>
        <div class="steps">
          <div class="step a" style="--d:2"><i>1</i><span>📝</span><b>Contestas 7 preguntas</b><small>Personas, ocasión, experiencia, edades, lugar, presupuesto y notas.</small></div>
          <div class="arrow a" style="--d:3">→</div>
          <div class="step a" style="--d:4"><i>2</i><span>🧠</span><b>El Prompt Maestro</b><small>Combina tus respuestas con nuestra experiencia de dinámicas pasadas.</small></div>
          <div class="arrow a" style="--d:5">→</div>
          <div class="step a" style="--d:6"><i>3</i><span>🎉</span><b>Plan listo</b><small>Reglas, materiales y tiempos. Lo ajustas platicando con MamiuGPT.</small></div>
        </div>
      </div>`,

    // 6. Salsa secreta
    () => `
      <div class="ps">
        <div class="tag a">NUESTRA SALSA SECRETA</div>
        <h2 class="a" style="--d:1">Años de experiencia familiar en cada respuesta</h2>
        <div class="grid2">
          ${[
            ["🎅", "Secret Santa con regalo secundario", "Regalo broma, meme, serenata… y todos adivinan a quién va."],
            ["😇😈", "Diablos contra Santos", "Improvisación por equipos con jueces. El ángel y el diablo aconsejan."],
            ["💍", "Equipo Novia vs. Equipo Novio", "Quizzes, bolsa de maíz, voltear el vaso… competencia total."],
            ["⚽", "Gender Reveal mundialista", "6 equipos, torneo de fútbol y regalos para el campeón."],
          ].map(([e, t, s], i) => `<div class="card row a" style="--d:${i + 2}"><span>${e}</span><div><b>${t}</b><small>${s}</small></div></div>`).join("")}
        </div>
      </div>`,

    // 7. Para cualquier ocasión
    () => `
      <div class="ps">
        <div class="tag a">PARA CUALQUIER OCASIÓN</div>
        <h2 class="a" style="--d:1">Navidad, bodas, cumpleaños… y lo que se te ocurra</h2>
        <div class="occ a" style="--d:2">
          ${["🎄 Navidad", "🎆 Año Nuevo", "🪅 Posada", "💍 Boda", "🎃 Halloween", "🎂 Cumpleaños", "👶 Gender Reveal", "🌷 Día de las Madres", "🍼 Baby Shower", "🏡 Reunión casual"].map((o) => `<span>${o}</span>`).join("")}
        </div>
        <p class="sub a" style="--d:3">Y con <b>${(window.MAMIU_THEMES?.THEMES || []).length} temas de colores</b> para cada ocasión:</p>
        <div class="swatches a" style="--d:4">
          ${(window.MAMIU_THEMES?.THEMES || []).map((t) => `<div class="sw" title="${t.name}" style="background:linear-gradient(135deg, ${t.c.accent}, ${t.c.accent3})"><span>${t.emoji}</span></div>`).join("")}
        </div>
      </div>`,

    // 8. Competencia
    () => {
      const rows = [
        ["Hecha a la medida de tu familia", "✅", "❌", "✅"],
        ["Lista en minutos", "❌", "🤏", "✅"],
        ["Disponible 24/7", "❌", "✅", "✅"],
        ["No se ofende si no te gusta", "❌", "✅", "✅"],
        ["Gratis", "✅", "✅", "✅"],
      ];
      return `
      <div class="ps">
        <div class="tag a">LA COMPETENCIA</div>
        <h2 class="a" style="--d:1">¿Por qué MamiuGPT?</h2>
        <table class="cmp a" style="--d:2">
          <thead><tr><th></th><th>👵 La tía organizadora</th><th>📌 Pinterest</th><th class="hl">${themeEmoji()} MamiuGPT</th></tr></thead>
          <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="hl">${r[3]}</td></tr>`).join("")}</tbody>
        </table>
        <p class="foot small a" style="--d:3">* Con todo respeto y cariño para todas las tías organizadoras. 💐</p>
      </div>`;
    },

    // 9. Modelo de negocio
    () => `
      <div class="ps">
        <div class="tag a">MODELO DE NEGOCIO</div>
        <h2 class="a" style="--d:1">Los números</h2>
        <div class="money">
          <div class="mcol a" style="--d:2">
            <small>COSTOS</small>
            <div class="mbig">$0</div>
            <ul><li>🌐 Hosting en GitHub Pages: gratis</li><li>🤖 Modelos de IA gratis en OpenRouter</li><li>☕ Café del desarrollador: no incluido</li></ul>
          </div>
          <div class="mcol win a" style="--d:3">
            <small>GANANCIAS</small>
            <div class="mbig">∞</div>
            <ul><li>😂 Risas</li><li>📸 Fotos chistosas para el grupo de WhatsApp</li><li>🤗 Abrazos</li><li>🏆 Ser la familia más divertida de la colonia</li></ul>
          </div>
        </div>
      </div>`,

    // 10. Tracción
    () => `
      <div class="ps ps-center">
        <div class="tag a">TRACCIÓN</div>
        <h2 class="a" style="--d:1">Probado en la familia más exigente del mundo:</h2>
        <h2 class="big a" style="--d:2"><span class="pg">la nuestra.</span></h2>
        <div class="checks">
          ${["Navidades con Secret Santa", "Bodas Novia vs. Novio", "Gender Reveal con torneo", "Diablos contra Santos"].map((c, i) => `<span class="a" style="--d:${i + 3}">✅ ${c}</span>`).join("")}
        </div>
      </div>`,

    // 11. El trato
    () => `
      <div class="ps ps-center ps-ask">
        <div class="tag a">EL TRATO</div>
        <p class="ask-small a" style="--d:1">Pedimos</p>
        <div class="ask-big a" style="--d:2"><span class="pg">1,000,000 de abrazos</span> 🤗</div>
        <p class="ask-small a" style="--d:3">a cambio del</p>
        <div class="ask-big a" style="--d:4"><span class="pg">10% de la próxima Navidad</span> 🎄</div>
        <p class="sub a" style="--d:5">Incluye: derecho a escoger el primer regalo del Secret Santa.</p>
      </div>`,

    // 12. Cierre
    () => `
      <div class="ps ps-center">
        <div class="huge-emoji a">🤝</div>
        <h2 class="big a" style="--d:1">¿Hay trato?</h2>
        <p class="lead a" style="--d:2">Pruébalo ahora y armen la mejor reunión familiar de su vida.</p>
        <button class="pitch-cta a" style="--d:3" data-action="try">✨ Probar MamiuGPT</button>
        <p class="sub a" style="--d:4">Gracias, Sharks. 🦈</p>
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
    $("pitchNext").focus();
  }

  function close() {
    $("pitch").classList.add("hidden");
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
