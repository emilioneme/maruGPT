// ===================================================================
//  MaruEmergencia — Lógica de la app
// ===================================================================
(function () {
  const { PREGUNTAS, construirPromptMaestro } = window.MAMIU_PROMPT;
  const API = window.MAMIU_API;
  const $ = (id) => document.getElementById(id);

  const STORE_KEY = "mamiu.sessions";
  const ACTIVE_KEY = "mamiu.active";

  // ---------------------------------------------------------------
  //  Estado
  // ---------------------------------------------------------------
  let sessions = loadSessions();
  let activeId = localStorage.getItem(ACTIVE_KEY);
  let controller = null; // AbortController del streaming actual
  let streaming = false;

  function loadSessions() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); }
    catch { return []; }
  }
  function saveSessions() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(sessions)); }
    catch (e) { toast("No se pudo guardar (¿almacenamiento lleno?)"); }
  }
  function setActive(id) {
    activeId = id;
    if (id) localStorage.setItem(ACTIVE_KEY, id);
    else localStorage.removeItem(ACTIVE_KEY);
  }
  const getSession = (id) => sessions.find((s) => s.id === id);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const THEMES = window.MAMIU_THEMES;
  const themeEmoji = () => THEMES.current().emoji;

  // Emoji según la ocasión (para la lista y la tarjeta)
  const OCCASION_EMOJI = [
    [/navidad|christmas|noche ?buena/i, "🎄"], [/posada/i, "🪅"], [/a[ñn]o nuevo/i, "🎆"],
    [/halloween|muertos/i, "🎃"], [/boda|wedding|novi/i, "💍"], [/gender|revelaci/i, "👶"],
    [/baby/i, "🍼"], [/cumple/i, "🎂"], [/madre|mam[aá]/i, "🌷"], [/padre|pap[aá]/i, "👔"],
    [/graduaci/i, "🎓"], [/aniversario/i, "💞"], [/pascua/i, "🐣"], [/reuni/i, "🏡"],
  ];
  function occasionEmoji(text) {
    for (const [re, e] of OCCASION_EMOJI) if (re.test(text || "")) return e;
    return "🎉";
  }
  function relDate(ts) {
    const d = new Date(ts), now = new Date();
    const days = Math.floor((new Date(now.toDateString()) - new Date(d.toDateString())) / 864e5);
    if (days === 0) return "Hoy";
    if (days === 1) return "Ayer";
    if (days < 7) return `Hace ${days} días`;
    return d.toLocaleDateString("es", { day: "numeric", month: "short" });
  }

  // Ocasiones rápidas de la pantalla de bienvenida
  const STARTERS = [
    ["🎄", "Navidad"], ["🎃", "Halloween"], ["💍", "Boda"], ["👶", "Gender Reveal"],
    ["🎂", "Cumpleaños"], ["🎆", "Año Nuevo"], ["🪅", "Posada"], ["🏡", "Reunión casual"],
  ];

  // ---------------------------------------------------------------
  //  Vistas
  // ---------------------------------------------------------------
  function showView(name) {
    $("welcomeView").classList.toggle("hidden", name !== "welcome");
    $("formView").classList.toggle("hidden", name !== "form");
    $("chatView").classList.toggle("hidden", name !== "chat");
    $("composerWrap").classList.toggle("hidden", name !== "chat");
    if (name !== "chat") $("topbarTitle").textContent = name === "form" ? "Nueva dinámica" : "MaruEmergencia";
  }

  // ---------------------------------------------------------------
  //  Sidebar
  // ---------------------------------------------------------------
  function renderSidebar() {
    const list = $("sessionList");
    list.innerHTML = "";
    if (!sessions.length) {
      list.innerHTML = '<div class="sessions-empty"><span>🎈</span>Aún no hay dinámicas.<br/>¡Crea la primera!</div>';
      return;
    }
    const sorted = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);
    for (const s of sorted) {
      const el = document.createElement("div");
      el.className = "session" + (s.id === activeId ? " active" : "");
      el.dataset.id = s.id;
      el.innerHTML = `
        <span class="s-emoji"></span>
        <span class="s-text"><span class="s-title"></span><span class="s-date"></span></span>
        <span class="s-actions">
          <button data-act="rename" title="Renombrar">✏️</button>
          <button data-act="delete" title="Borrar">🗑</button>
        </span>`;
      el.querySelector(".s-title").textContent = s.title;
      el.querySelector(".s-emoji").textContent = occasionEmoji(s.answers?.ocasion || s.title);
      el.querySelector(".s-date").textContent = relDate(s.updatedAt);
      el.addEventListener("click", (e) => {
        const act = e.target.closest("button")?.dataset.act;
        if (act === "delete") return deleteSession(s.id);
        if (act === "rename") return startRename(el, s);
        if (e.target.tagName === "INPUT") return;
        openSession(s.id);
      });
      list.appendChild(el);
    }
  }

  function startRename(el, s) {
    const titleEl = el.querySelector(".s-text");
    const input = document.createElement("input");
    input.className = "rename";
    input.value = s.title;
    titleEl.replaceWith(input);
    el.querySelector(".s-actions").style.display = "none";
    input.focus();
    input.select();
    let done = false;
    const finish = (save) => {
      if (done) return;
      done = true;
      if (save && input.value.trim()) {
        s.title = input.value.trim().slice(0, 80);
        saveSessions();
        if (s.id === activeId) $("topbarTitle").textContent = s.title;
      }
      renderSidebar();
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") finish(true);
      if (e.key === "Escape") finish(false);
    });
    input.addEventListener("blur", () => finish(true));
  }

  function deleteSession(id) {
    const s = getSession(id);
    if (!s || !confirm(`¿Borrar "${s.title}"?`)) return;
    if (id === activeId && streaming) stopStreaming();
    sessions = sessions.filter((x) => x.id !== id);
    saveSessions();
    if (id === activeId) {
      setActive(null);
      showView("welcome");
    }
    renderSidebar();
  }

  function openSidebar() { $("sidebar").classList.add("open"); $("backdrop").classList.add("show"); }
  function closeSidebar() { $("sidebar").classList.remove("open"); $("backdrop").classList.remove("show"); }

  // ---------------------------------------------------------------
  //  Formulario "Crear Nueva Dinámica"
  // ---------------------------------------------------------------
  function buildForm() {
    const wrap = $("questions");
    wrap.innerHTML = "";
    PREGUNTAS.forEach((p, idx) => {
      const q = document.createElement("div");
      q.className = "q";
      const inputId = `q_${p.id}`;
      q.innerHTML = `
        <label for="${inputId}"><span class="q-icon">${p.icon || idx + 1}</span><span class="q-text"></span></label>
        ${p.textarea ? `<textarea id="${inputId}" name="${p.id}"></textarea>` : `<input id="${inputId}" name="${p.id}" type="text" />`}
        <div class="chips"></div>`;
      q.querySelector(".q-text").textContent = p.label;
      const field = q.querySelector(p.textarea ? "textarea" : "input");
      field.placeholder = p.placeholder || "";

      const chipsEl = q.querySelector(".chips");
      for (const sug of p.suggestions || []) {
        const c = document.createElement("button");
        c.type = "button";
        c.className = "chip";
        c.textContent = sug;
        c.addEventListener("click", () => toggleChip(field, sug, p.multi));
        chipsEl.appendChild(c);
      }
      field.addEventListener("input", () => {
        syncChips(q, field, p.multi);
        q.classList.toggle("done", !!field.value.trim());
        updateProgress();
      });
      wrap.appendChild(q);
    });
  }

  function updateProgress() {
    const total = PREGUNTAS.length;
    const done = PREGUNTAS.filter((p) => ($(`q_${p.id}`)?.value || "").trim()).length;
    $("progressFill").style.width = `${(done / total) * 100}%`;
    $("progressText").textContent = `${done} de ${total} contestadas`;
  }

  const SEP = ", ";
  function splitValues(v) { return v.split(/\s*,\s*/).map((x) => x.trim()).filter(Boolean); }

  function toggleChip(field, value, multi) {
    if (!multi) {
      field.value = field.value.trim() === value ? "" : value;
    } else {
      const parts = splitValues(field.value);
      const i = parts.findIndex((x) => x.toLowerCase() === value.toLowerCase());
      if (i >= 0) parts.splice(i, 1);
      else parts.push(value);
      field.value = parts.join(SEP);
    }
    field.dispatchEvent(new Event("input"));
    field.focus();
  }

  function syncChips(q, field, multi) {
    const v = field.value.trim().toLowerCase();
    const parts = multi ? splitValues(v) : [v];
    q.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("on", parts.includes(c.textContent.toLowerCase()));
    });
  }

  function openForm(prefill) {
    if (streaming) stopStreaming();
    $("dynForm").reset();
    document.querySelectorAll(".chip.on").forEach((c) => c.classList.remove("on"));
    document.querySelectorAll(".q.done").forEach((q) => q.classList.remove("done"));
    if (prefill && typeof prefill === "object" && !(prefill instanceof Event)) {
      for (const [k, v] of Object.entries(prefill)) {
        const f = $(`q_${k}`);
        if (f) { f.value = v; f.dispatchEvent(new Event("input")); }
      }
    }
    updateProgress();
    setActive(null);
    renderSidebar();
    showView("form");
    closeSidebar();
    $("formView").scrollTop = 0;
    if (window.innerWidth > 860) setTimeout(() => $(`q_${PREGUNTAS[0].id}`)?.focus(), 50);
  }

  function submitForm(e) {
    e.preventDefault();
    const respuestas = {};
    for (const p of PREGUNTAS) respuestas[p.id] = ($(`q_${p.id}`).value || "").trim();

    const filled = Object.values(respuestas).filter(Boolean).length;
    if (!filled) {
      toast("Contesta al menos una pregunta 🙂");
      return;
    }

    const prompt = construirPromptMaestro(respuestas);
    const session = {
      id: uid(),
      title: makeTitle(respuestas),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      answers: respuestas,
      messages: [{ role: "user", content: prompt, master: true }],
    };
    sessions.push(session);
    saveSessions();
    openSession(session.id);
    generate();
  }

  function makeTitle(r) {
    const occ = r.ocasion ? r.ocasion : "Dinámica";
    const exp = r.experiencia ? " · " + splitValues(r.experiencia)[0] : "";
    return (occ + exp).slice(0, 60);
  }

  // ---------------------------------------------------------------
  //  Chat
  // ---------------------------------------------------------------
  function openSession(id) {
    const s = getSession(id);
    if (!s) return;
    if (streaming && id !== activeId) stopStreaming();
    setActive(id);
    renderSidebar();
    showView("chat");
    $("topbarTitle").textContent = s.title;
    renderMessages();
    closeSidebar();
    scrollToBottom(true);
    if (window.innerWidth > 860) $("input").focus();
  }

  function renderMessages() {
    const s = getSession(activeId);
    const box = $("messages");
    box.innerHTML = "";
    if (!s) return;
    s.messages.forEach((m, i) => box.appendChild(messageEl(s, m, i)));
    markLast();
  }

  function messageEl(s, m, i) {
    if (m.master) return briefEl(s, m);

    const el = document.createElement("div");
    el.className = `msg ${m.role === "user" ? "user" : "assistant"}`;
    el.dataset.index = i;
    el.innerHTML = `<div class="avatar">${themeEmoji()}</div><div class="body"></div>`;
    const body = el.querySelector(".body");

    if (m.role === "user") {
      body.textContent = m.content;
    } else {
      const md = document.createElement("div");
      md.className = "md" + (m.error ? " error" : "");
      md.innerHTML = window.renderMarkdown(m.content || "");
      body.appendChild(md);
      body.appendChild(actionsEl(i, m));
    }
    return el;
  }

  function briefEl(s, m) {
    const el = document.createElement("div");
    el.className = "brief";
    const a = s.answers || {};
    const items = PREGUNTAS.filter((p) => a[p.id])
      .map((p) => `<div class="brief-item"><small>${escapeHtml(p.promptLabel)}</small><span>${escapeHtml(a[p.id])}</span></div>`)
      .join("");
    const em = occasionEmoji(a.ocasion);
    el.innerHTML = `
      <div class="brief-emoji">${em}</div>
      <h3>${em} ${escapeHtml(a.ocasion ? "Dinámica de " + a.ocasion : "Nueva dinámica")}</h3>
      <div class="brief-grid">${items}</div>
      <details><summary>Ver Prompt Maestro</summary><pre></pre></details>`;
    el.querySelector("pre").textContent = m.content;
    return el;
  }

  function actionsEl(i, m) {
    const wrap = document.createElement("div");
    wrap.className = "msg-actions";
    if (!m.error) {
      const copy = document.createElement("button");
      copy.textContent = "📋 Copiar";
      copy.addEventListener("click", () => copyText(m.content));
      wrap.appendChild(copy);
    }
    const regen = document.createElement("button");
    regen.textContent = m.error ? "🔄 Reintentar" : "🔄 Regenerar";
    regen.className = "regen";
    regen.addEventListener("click", () => regenerate(i));
    wrap.appendChild(regen);
    return wrap;
  }

  function markLast() {
    const msgs = $("messages").querySelectorAll(".msg");
    msgs.forEach((m) => m.classList.remove("last"));
    const last = msgs[msgs.length - 1];
    if (last) last.classList.add("last");
    // Solo el último mensaje del asistente puede regenerarse
    $("messages").querySelectorAll(".msg.assistant").forEach((m) => {
      const btn = m.querySelector(".regen");
      if (btn) btn.style.display = m === last ? "" : "none";
    });
  }

  function sendMessage(e) {
    e && e.preventDefault();
    if (streaming) return;
    const input = $("input");
    const text = input.value.trim();
    if (!text) return;
    const s = getSession(activeId);
    if (!s) return;

    // Si el último mensaje fue un error, lo quitamos
    const last = s.messages[s.messages.length - 1];
    if (last && last.error) s.messages.pop();

    s.messages.push({ role: "user", content: text });
    s.updatedAt = Date.now();
    saveSessions();
    input.value = "";
    autoResize();
    renderMessages();
    renderSidebar();
    generate();
  }

  function regenerate(index) {
    if (streaming) return;
    const s = getSession(activeId);
    if (!s) return;
    s.messages = s.messages.slice(0, index);
    saveSessions();
    renderMessages();
    generate();
  }

  async function generate() {
    const s = getSession(activeId);
    if (!s) return;

    const history = s.messages
      .filter((m) => !m.error)
      .map((m) => ({ role: m.role, content: m.content }));

    const msg = { role: "assistant", content: "" };
    s.messages.push(msg);
    const index = s.messages.length - 1;
    const el = messageEl(s, msg, index);
    const md = el.querySelector(".md");
    el.querySelector(".msg-actions").style.visibility = "hidden";
    md.classList.add("typing");
    $("messages").appendChild(el);
    markLast();
    scrollToBottom(true);

    setStreaming(true);
    controller = new AbortController();
    const sessionId = s.id;
    let pending = false;

    try {
      await API.streamChat(
        history,
        (chunk) => {
          msg.content += chunk;
          if (!pending) {
            pending = true;
            requestAnimationFrame(() => {
              pending = false;
              if (activeId !== sessionId) return;
              const nearBottom = isNearBottom();
              md.innerHTML = window.renderMarkdown(msg.content);
              if (nearBottom) scrollToBottom();
            });
          }
        },
        controller.signal
      );
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
        if (!msg.content) {
          msg.error = true;
          msg.content = "⚠️ " + (err.userMessage || "No se pudo conectar. Revisa tu internet e intenta de nuevo.");
        } else {
          msg.content += "\n\n_(La respuesta se interrumpió.)_";
        }
      }
    } finally {
      setStreaming(false);
      controller = null;
      if (!msg.content) {
        // Se detuvo antes de recibir nada: quitamos el mensaje vacío
        const sess = getSession(sessionId);
        if (sess) sess.messages = sess.messages.filter((m) => m !== msg);
      }
      const sess = getSession(sessionId);
      if (sess) {
        sess.updatedAt = Date.now();
        saveSessions();
      }
      if (activeId === sessionId) {
        renderMessages();
        if (isNearBottom(200)) scrollToBottom();
      }
      renderSidebar();
    }
  }

  function setStreaming(on) {
    streaming = on;
    $("sendBtn").classList.toggle("hidden", on);
    $("stopBtn").classList.toggle("hidden", !on);
  }
  function stopStreaming() {
    if (controller) controller.abort();
  }

  // ---------------------------------------------------------------
  //  Utilidades
  // ---------------------------------------------------------------
  function scrollToBottom(force) {
    const v = $("chatView");
    if (force || isNearBottom()) v.scrollTop = v.scrollHeight;
  }
  function isNearBottom(px = 120) {
    const v = $("chatView");
    return v.scrollHeight - v.scrollTop - v.clientHeight < px;
  }
  function autoResize() {
    const t = $("input");
    t.style.height = "auto";
    t.style.height = Math.min(t.scrollHeight, 200) + "px";
  }
  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copiado ✅");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("Copiado ✅");
    }
  }
  let toastTimer;
  function toast(text) {
    const t = $("toast");
    t.textContent = text;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2200);
  }

  // ---------------------------------------------------------------
  //  Configuración
  // ---------------------------------------------------------------
  function currentMode() {
    return document.querySelector('input[name="connMode"]:checked')?.value || "default";
  }
  function showModeFields() {
    const mode = currentMode();
    document.querySelectorAll(".mode-field").forEach((el) => {
      el.classList.toggle("hidden", !el.dataset.mode.split(" ").includes(mode));
    });
  }
  function openSettings() {
    const s = API.getSettings();
    const cfg = window.MAMIU_CONFIG;
    document.querySelectorAll('input[name="connMode"]').forEach((r) => (r.checked = r.value === s.mode));
    $("defaultModeDesc").textContent = `Servidor de MaruEmergencia · ${cfg.MODEL_LABEL || cfg.MODEL}`;
    $("apiKeyInput").value = s.apiKey || "";
    $("workerUrlInput").value = s.workerUrl || "";
    setKeyVisible(false);
    showModeFields();
    loadModels(s.model || "");
    updateConnStatus();
    $("settingsModal").classList.remove("hidden");
    closeSidebar();
  }
  // Lista de modelos de OpenRouter (pública, no necesita key)
  let modelsCache = null;
  async function loadModels(selected) {
    const sel = $("modelSelect");
    if (!modelsCache) {
      sel.innerHTML = '<option value="">Cargando modelos…</option>';
      try {
        const res = await fetch("https://openrouter.ai/api/v1/models");
        const data = await res.json();
        modelsCache = (data.data || []).map((m) => {
          const pIn = parseFloat(m.pricing?.prompt || "0");
          const pOut = parseFloat(m.pricing?.completion || "0");
          return { id: m.id, name: m.name || m.id, free: pIn === 0 && pOut === 0 && !m.id.startsWith("openrouter/"), pIn, pOut };
        });
        modelsCache.sort((a, b) => a.name.localeCompare(b.name));
      } catch (e) {
        modelsCache = null;
        sel.innerHTML = "";
        addOpt(sel, "", `Por defecto (${window.MAMIU_CONFIG.MODEL_LABEL || window.MAMIU_CONFIG.MODEL})`);
        if (selected) addOpt(sel, selected, selected);
        sel.value = selected;
        $("modelHint").textContent = "No se pudo cargar la lista de modelos. Revisa tu conexión.";
        return;
      }
    }
    const freeOnly = $("freeOnly").checked;
    sel.innerHTML = "";
    addOpt(sel, "", `Por defecto (${window.MAMIU_CONFIG.MODEL_LABEL || window.MAMIU_CONFIG.MODEL})`);
    const list = modelsCache.filter((m) => !freeOnly || m.free);
    for (const m of list) {
      const price = m.free ? "GRATIS" : `$${(m.pIn * 1e6).toFixed(2)} / $${(m.pOut * 1e6).toFixed(2)} por 1M tokens`;
      addOpt(sel, m.id, `${m.name} — ${price}`);
    }
    if (selected && !list.some((m) => m.id === selected)) addOpt(sel, selected, selected);
    sel.value = selected;
  }
  function addOpt(sel, value, text) {
    const o = document.createElement("option");
    o.value = value;
    o.textContent = text;
    sel.appendChild(o);
  }

  function setKeyVisible(show) {
    $("apiKeyInput").type = show ? "text" : "password";
    $("toggleKey").querySelector(".eye-open").classList.toggle("hidden", show);
    $("toggleKey").querySelector(".eye-closed").classList.toggle("hidden", !show);
    const label = show ? "Ocultar API key" : "Mostrar API key";
    $("toggleKey").setAttribute("aria-label", label);
    $("toggleKey").title = label;
  }

  function closeSettings() { $("settingsModal").classList.add("hidden"); }
  function saveSettingsForm() {
    const mode = currentMode();
    const data = {
      mode,
      apiKey: $("apiKeyInput").value.trim(),
      workerUrl: $("workerUrlInput").value.trim(),
      model: $("modelSelect").value,
    };
    if (mode === "key" && !data.apiKey) { toast("Pega tu API key 🔑"); $("apiKeyInput").focus(); return; }
    if (mode === "worker" && !/^https?:\/\/\S+$/i.test(data.workerUrl)) { toast("Pon una URL válida (https://…)"); $("workerUrlInput").focus(); return; }
    localStorage.setItem("mamiu.settings", JSON.stringify(data));
    closeSettings();
    toast("Configuración guardada ✅");
  }
  function updateConnStatus() {
    const s = API.getSettings();
    const el = $("connStatus");
    if (s.mode === "key") el.textContent = "🔑 Usando tu API key personal (para pruebas).";
    else if (s.mode === "worker") el.textContent = "🛠️ Usando tu propio Worker (para pruebas).";
    else el.textContent = "✅ Usando el servidor de MaruEmergencia.";
  }

  // ---------------------------------------------------------------
  //  Temas
  // ---------------------------------------------------------------
  function openThemes() {
    renderThemeGrid();
    $("themeModal").classList.remove("hidden");
    closeSidebar();
  }
  function closeThemes() { $("themeModal").classList.add("hidden"); }

  function renderThemeGrid() {
    const cur = THEMES.current().id;
    const grid = $("themeGrid");
    grid.innerHTML = "";
    for (const t of THEMES.THEMES) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "theme-card" + (t.id === cur ? " active" : "");
      b.style.background = t.c.elev;
      b.style.color = t.c.text;
      b.style.borderColor = t.id === cur ? t.c.accent : t.c.border;
      b.innerHTML = `
        <div class="tc-preview" style="background: radial-gradient(circle at 75% 20%, ${t.c.accent}66, transparent 60%), radial-gradient(circle at 15% 90%, ${t.c.accent3}55, transparent 55%), ${t.c.main}">
          <span>${t.emoji}</span>
          <div class="tc-bar"><i style="background:${t.c.accent}"></i><i style="background:${t.c.accent2}"></i><i style="background:${t.c.accent3}"></i></div>
        </div>
        <div class="tc-name"><span>${t.name}</span><span class="tc-check" style="background:linear-gradient(135deg, ${t.c.accent}, ${t.c.accent3}); color:${t.c.on}">✓</span></div>`;
      b.addEventListener("click", () => {
        THEMES.apply(t.id);
        renderThemeGrid();
      });
      grid.appendChild(b);
    }
  }

  function renderStarters() {
    const wrap = $("starters");
    wrap.innerHTML = "";
    for (const [e, name] of STARTERS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "starter";
      b.innerHTML = `<span>${e}</span>${name}`;
      b.addEventListener("click", () => openForm({ ocasion: name }));
      wrap.appendChild(b);
    }
  }

  function renderFloaters() {
    const wrap = $("floaters");
    wrap.innerHTML = "";
    const t = THEMES.current();
    const n = window.innerWidth < 600 ? 10 : 18;
    for (let i = 0; i < n; i++) {
      const f = document.createElement("span");
      f.className = "floater";
      f.textContent = t.floaters[i % t.floaters.length];
      const size = 16 + Math.random() * 26;
      f.style.left = `${Math.random() * 100}%`;
      f.style.fontSize = `${size}px`;
      f.style.animationDuration = `${14 + Math.random() * 16}s`;
      f.style.animationDelay = `${-Math.random() * 30}s`;
      f.style.setProperty("--o", (t.dark ? 0.16 : 0.28) + Math.random() * 0.14);
      f.style.setProperty("--r", `${(Math.random() * 120 - 60).toFixed(0)}deg`);
      wrap.appendChild(f);
    }
  }

  function onThemeChange() {
    const t = THEMES.current();
    document.querySelectorAll(".theme-emoji").forEach((el) => (el.textContent = t.emoji));
    $("themeName").textContent = t.name;
    document.querySelectorAll(".msg.assistant .avatar").forEach((el) => (el.textContent = t.emoji));
    renderFloaters();
  }

  // ---------------------------------------------------------------
  //  Eventos
  // ---------------------------------------------------------------
  $("newDynamicBtn").addEventListener("click", () => openForm());
  $("welcomeNewBtn").addEventListener("click", () => openForm());
  $("cancelForm").addEventListener("click", () => {
    showView("welcome");
  });
  $("dynForm").addEventListener("submit", submitForm);

  $("composer").addEventListener("submit", sendMessage);
  $("input").addEventListener("input", autoResize);
  $("input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && window.innerWidth > 860) {
      e.preventDefault();
      sendMessage();
    }
  });
  $("stopBtn").addEventListener("click", stopStreaming);

  $("openSidebar").addEventListener("click", openSidebar);
  $("closeSidebar").addEventListener("click", closeSidebar);
  $("backdrop").addEventListener("click", closeSidebar);

  $("settingsBtn").addEventListener("click", openSettings);
  $("closeSettings").addEventListener("click", closeSettings);
  $("toggleKey").addEventListener("click", () => setKeyVisible($("apiKeyInput").type === "password"));
  $("freeOnly").addEventListener("change", () => loadModels($("modelSelect").value));
  document.querySelectorAll('input[name="connMode"]').forEach((r) => r.addEventListener("change", showModeFields));
  $("saveSettings").addEventListener("click", saveSettingsForm);
  $("settingsModal").addEventListener("click", (e) => {
    if (e.target.id === "settingsModal") closeSettings();
  });
  $("clearAllBtn").addEventListener("click", () => {
    if (!confirm("¿Borrar TODAS las dinámicas guardadas en este navegador?")) return;
    stopStreaming();
    sessions = [];
    saveSessions();
    setActive(null);
    renderSidebar();
    showView("welcome");
    closeSettings();
    toast("Listo, todo borrado 🧹");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !window.MAMIU_PITCH.isOpen()) { closeSettings(); closeThemes(); closeSidebar(); }
  });
  document.querySelectorAll("[data-close]").forEach((b) =>
    b.addEventListener("click", () => $(b.dataset.close).classList.add("hidden"))
  );

  // Temas
  $("themeBtn").addEventListener("click", openThemes);
  $("themeBtnTop").addEventListener("click", openThemes);
  $("themeModal").addEventListener("click", (e) => { if (e.target.id === "themeModal") closeThemes(); });
  document.addEventListener("mamiu:theme", onThemeChange);

  // Shark Tank Pitch
  window.MAMIU_PITCH.init({ onTry: () => openForm() });
  ["pitchBtnSide", "pitchBtnTop", "pitchBtnWelcome"].forEach((id) =>
    $(id).addEventListener("click", () => { closeSidebar(); window.MAMIU_PITCH.open(); })
  );

  // ---------------------------------------------------------------
  //  Inicio
  // ---------------------------------------------------------------
  buildForm();
  renderStarters();
  onThemeChange();
  renderSidebar();
  if (activeId && getSession(activeId)) openSession(activeId);
  else showView("welcome");
})();
