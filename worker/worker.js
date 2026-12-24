// ===================================================================
//  MariaEmergencias — Cloudflare Worker (proxy hacia OpenRouter)
// ===================================================================
//  Este código NO se sirve en GitHub Pages: se copia y pega en
//  Cloudflare Workers. La API key vive en Cloudflare como secreto
//  llamado OPENROUTER_KEY y nunca aparece en el repositorio.
// ===================================================================

// Sitios que pueden usar este Worker (tu GitHub Pages + pruebas locales)
const ALLOWED_ORIGINS = [
  "https://emilioneme.github.io",
  "https://www.emilioneme.com",
  "https://emilioneme.com",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
];

// Modelos permitidos (para que nadie lo use con modelos caros).
// Todos los modelos GRATIS (los que terminan en ":free") siempre se permiten.
// Si algún día le pones créditos a OpenRouter, agrega aquí los de pago
// que quieras permitir, por ejemplo: "google/gemini-2.5-flash"
const ALLOWED_PAID_MODELS = [];

function modelAllowed(model) {
  return typeof model === "string" && (model.endsWith(":free") || ALLOWED_PAID_MODELS.includes(model));
}

// Límite de tokens por respuesta
const MAX_TOKENS = 4000;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      "Access-Control-Allow-Origin": allowed ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: { message: "Método no permitido" } }, 405, cors);
    if (!allowed) return json({ error: { message: "Origen no autorizado" } }, 403, cors);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: { message: "JSON inválido" } }, 400, cors); }

    const model = body.model;
    if (!modelAllowed(model)) {
      return json({ error: { message: `Modelo no permitido: ${model}` } }, 403, cors);
    }
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 100) {
      return json({ error: { message: "Mensajes inválidos" } }, 400, cors);
    }

    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": origin,
        "X-Title": "MariaEmergencias",
      },
      body: JSON.stringify({
        model,
        messages: body.messages.map((m) => ({ role: String(m.role), content: String(m.content) })),
        stream: body.stream !== false,
        temperature: typeof body.temperature === "number" ? Math.min(Math.max(body.temperature, 0), 1.5) : 0.9,
        max_tokens: MAX_TOKENS,
      }),
    });

    const headers = new Headers(cors);
    headers.set("Content-Type", upstream.headers.get("Content-Type") || "application/json");
    headers.set("Cache-Control", "no-cache");
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}
