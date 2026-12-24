// ===================================================================
//  MariaEmergencias — Configuración
// ===================================================================
//  Aquí van las cosas que quizá quieras cambiar sin tocar el resto.
// ===================================================================

window.MAMIU_CONFIG = {
  // URL de tu Cloudflare Worker (el proxy que guarda la API key).
  // Es la conexión "Predeterminada" de Configuración.
  WORKER_URL: "https://maruemergencia.emilioneme22.workers.dev",

  // Modelo de OpenRouter que se usa por defecto.
  // Lista completa: https://openrouter.ai/models
  // El Worker solo acepta modelos gratis (":free") y los que pongas
  // en ALLOWED_PAID_MODELS dentro de worker/worker.js.
  MODEL: "nvidia/nemotron-3.5-lightning:free",

  // Nombre bonito del modelo por defecto (se muestra en Configuración).
  MODEL_LABEL: "NVIDIA: Nemotron 3.5 Lightning",

  // Temperatura: más alto = más creativo / loco. (0.0 – 1.5)
  TEMPERATURE: 0.9,

  // Nombre que aparece en OpenRouter cuando se usa una key directa.
  APP_NAME: "MariaEmergencias",
};
