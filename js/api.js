// ===================================================================
//  MaruEmergencia — Conexión con el LLM (vía Worker o key personal)
// ===================================================================
(function () {
  const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

  // Configuración guardada en este navegador:
  //   mode: "default" (Worker de MaruEmergencia) | "worker" (Worker propio) | "key" (API key propia)
  function getSettings() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem("mamiu.settings") || "{}") || {}; } catch {}
    if (!["default", "worker", "key"].includes(s.mode)) s.mode = "default";
    return s;
  }

  function resolveEndpoint() {
    const cfg = window.MAMIU_CONFIG;
    const s = getSettings();
    const custom = (s.model || "").trim();

    // 3) API key propia → directo a OpenRouter
    if (s.mode === "key") {
      if (!s.apiKey || !s.apiKey.trim()) return null;
      return {
        url: OPENROUTER_URL,
        model: custom || cfg.MODEL,
        headers: {
          Authorization: `Bearer ${s.apiKey.trim()}`,
          "HTTP-Referer": location.origin,
          "X-Title": cfg.APP_NAME,
        },
      };
    }
    // 2) Worker propio
    if (s.mode === "worker") {
      if (!s.workerUrl || !/^https?:\/\//i.test(s.workerUrl.trim())) return null;
      return { url: s.workerUrl.trim().replace(/\/+$/, ""), model: custom || cfg.MODEL, headers: {} };
    }
    // 1) Predeterminada: Worker de MaruEmergencia con el modelo por defecto
    if (cfg.WORKER_URL) {
      return { url: cfg.WORKER_URL.replace(/\/+$/, ""), model: cfg.MODEL, headers: {} };
    }
    return null;
  }

  /**
   * Manda la conversación y va entregando el texto en pedazos.
   * @param {Array<{role:string, content:string}>} messages
   * @param {(chunk:string)=>void} onChunk
   * @param {AbortSignal} signal
   */
  async function streamChat(messages, onChunk, signal) {
    const ep = resolveEndpoint();
    if (!ep) {
      const err = new Error("NO_ENDPOINT");
      err.userMessage =
        "Falta completar la conexión. Abre **⚙️ Configuración** y pon tu API key o la URL de tu Worker, " +
        "o regresa a la conexión **Predeterminada**.";
      throw err;
    }

    const res = await fetch(ep.url, {
      method: "POST",
      signal,
      headers: { "Content-Type": "application/json", ...ep.headers },
      body: JSON.stringify({
        model: ep.model,
        messages,
        stream: true,
        temperature: window.MAMIU_CONFIG.TEMPERATURE,
      }),
    });

    if (!res.ok) {
      let detail = "";
      try {
        const j = await res.json();
        detail = j?.error?.message || JSON.stringify(j);
      } catch {
        try { detail = await res.text(); } catch {}
      }
      const err = new Error(`HTTP ${res.status}`);
      err.userMessage = friendlyError(res.status, detail);
      throw err;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let idx;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line.startsWith("data:")) continue; // comentarios SSE (": OPENROUTER PROCESSING")
        const data = line.slice(5).trim();
        if (data === "[DONE]") return;
        try {
          const json = JSON.parse(data);
          if (json.error) {
            const err = new Error("STREAM_ERROR");
            err.userMessage = friendlyError(json.error.code, json.error.message);
            throw err;
          }
          const delta = json.choices?.[0]?.delta?.content;
          if (delta) onChunk(delta);
        } catch (e) {
          if (e.userMessage) throw e;
          // JSON incompleto: lo ignoramos
        }
      }
    }
  }

  function friendlyError(status, detail) {
    const d = detail ? `\n\n> Detalle: ${String(detail).slice(0, 300)}` : "";
    switch (Number(status)) {
      case 401: return "La API key no es válida o fue revocada. 🔑" + d;
      case 402: return "La cuenta de OpenRouter no tiene créditos para este modelo. 💸 Abre **⚙️ Configuración** y elige un modelo **GRATIS**, o agrega créditos en OpenRouter." + d;
      case 400: case 404: return "Ese modelo no existe o no está disponible. Abre **⚙️ Configuración** y elige otro de la lista." + d;
      case 403: return "El servidor rechazó la petición (¿modelo no permitido u origen no autorizado?)." + d;
      case 429: return "Demasiadas peticiones (los modelos gratis tienen límite diario y a veces están saturados). Espera un momento o elige otro modelo en **⚙️ Configuración**. ⏳" + d;
      case 502: case 503: return "El modelo no está disponible ahorita. Intenta de nuevo en un rato." + d;
      default: return `Ocurrió un error (${status}).` + d;
    }
  }

  window.MAMIU_API = { streamChat, getSettings, resolveEndpoint };
})();
