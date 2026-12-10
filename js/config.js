// ===================================================================
//  MaruEmergencia — Configuración
// ===================================================================
//  Aquí van las cosas que quizá quieras cambiar sin tocar el resto.
// ===================================================================

window.MAMIU_CONFIG = {
  // URL de tu Cloudflare Worker (el proxy que guarda la API key).
  // Déjala vacía ("") mientras no tengas el Worker; en ese caso la app
  // te pedirá una API key personal en Configuración (solo para pruebas).
  // Ejemplo: "https://mamiugpt.tu-usuario.workers.dev"
  WORKER_URL: "",

  // Modelo de OpenRouter que se usa por defecto.
  // Lista completa: https://openrouter.ai/models
  // El Worker solo acepta modelos gratis (":free") y los que pongas
  // en ALLOWED_PAID_MODELS dentro de worker/worker.js.
  MODEL: "google/gemini-2.5-flash",

  // Temperatura: más alto = más creativo / loco. (0.0 – 1.5)
  TEMPERATURE: 0.9,

  // Nombre que aparece en OpenRouter cuando se usa una key directa.
  APP_NAME: "MaruEmergencia",
};
