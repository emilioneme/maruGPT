// ===================================================================
//  MariaEmergencias — Prompt Maestro y preguntas iniciales
// ===================================================================

// -------------------------------------------------------------------
//  EJEMPLOS DE DINÁMICAS QUE HEMOS HECHO ANTES
//  Para agregar más, añade otro elemento a la lista.
// -------------------------------------------------------------------
const EJEMPLOS_DINAMICAS = [
  "NAVIDAD — Secret Santa con regalo secundario: además del regalo normal, cada quien le da a su Secret Santa un regalo extra que puede ser un regalo broma, un meme hecho especialmente para esa persona, solucionarle un problema, o dedicarle una serenata con una canción. Todos tienen que adivinar a quién se lo está regalando.",
  "GUERRA DE DIABLOS CONTRA SANTOS — Competimos por equipos (diablos vs. santos) con escenarios de improvisación, y unos jueces deciden quién tuvo la mejor actuación. Por ejemplo: se sienta a una persona en una silla que necesita un consejo, y un diablo y un ángel le dan sus opiniones.",
  "BODAS — Equipo novia contra equipo novio, con todo tipo de actividades competitivas. Los clásicos: quizzes sobre los novios, la bolsa de maíz, quién voltea el vaso más rápido, etc.",
  "GENDER REVEAL — Competencias deportivas: armamos 6 equipos (3 de hombres y 3 de mujeres) para competir en fútbol y ver quién gana, y al final se dan regalos.",
];

// -------------------------------------------------------------------
//  PREGUNTAS DEL FORMULARIO "CREAR NUEVA DINÁMICA"
//  - id:        nombre interno
//  - label:     pregunta que se muestra
//  - promptLabel: cómo aparece en el Prompt Maestro
//  - suggestions: chips sugeridos (se pueden combinar y editar a mano)
//  - multi:     si se pueden elegir varias sugerencias a la vez
// -------------------------------------------------------------------
const PREGUNTAS = [
  {
    id: "personas",
    label: "¿Cuántas personas van a participar?",
    promptLabel: "Número de personas",
    placeholder: "Ej. 12",
    suggestions: ["2–5", "6–10", "10–20", "20–40", "Más de 40"],
    multi: false,
  },
  {
    id: "ocasion",
    label: "¿Cuál es la ocasión?",
    promptLabel: "Ocasión",
    placeholder: "Ej. Navidad",
    suggestions: ["Navidad", "Año Nuevo", "Posada", "Boda", "Halloween", "Cumpleaños", "Día de las Madres", "Baby shower", "Reunión casual"],
    multi: false,
  },
  {
    id: "experiencia",
    label: "¿Qué tipo de experiencia quieren?",
    promptLabel: "Tipo de experiencia",
    placeholder: "Ej. Caótica y competitiva",
    suggestions: ["Caótica", "Relajada", "Competitiva", "Improvisada", "Emotiva", "Creativa", "Por equipos", "Con premios"],
    multi: true,
  },
  {
    id: "edades",
    label: "¿Cuál es el rango de edades?",
    promptLabel: "Rango de edades",
    placeholder: "Ej. De 5 a 85 años",
    suggestions: ["Niños pequeños", "Adolescentes", "Adultos", "Abuelitos", "Todas las edades"],
    multi: true,
  },
  {
    id: "lugar",
    label: "¿Dentro o fuera de casa?",
    promptLabel: "Lugar",
    placeholder: "Ej. Jardín",
    suggestions: ["Dentro de casa", "Fuera de casa", "Jardín / patio", "Salón de eventos", "Ambos"],
    multi: false,
  },
  {
    id: "presupuesto",
    label: "¿Cuánto presupuesto hay o qué limitaciones tienen?",
    promptLabel: "Presupuesto / limitaciones",
    placeholder: "Ej. Máximo $500 en total, solo con lo que haya en casa…",
    suggestions: ["Sin presupuesto ($0)", "Presupuesto bajo", "Presupuesto medio", "Presupuesto alto", "Solo con lo que hay en casa", "Poco tiempo", "Espacio reducido", "Sin hacer mucho ruido"],
    multi: true,
  },
  {
    id: "detalle",
    label: "¿Quieren una respuesta concisa o detallada?",
    promptLabel: "Tipo de respuesta",
    placeholder: "Ej. Concisa",
    suggestions: ["Concisa", "Detallada", "Intermedia", "Paso a paso con tiempos"],
    multi: false,
  },
  {
    id: "notas",
    label: "Notas específicas",
    promptLabel: "Notas específicas",
    placeholder: "Ej. El abuelo no puede estar mucho tiempo de pie, tenemos 30 minutos, presupuesto bajo…",
    suggestions: ["Menos de 30 minutos", "Sin preparación previa", "Sin alcohol", "Hay personas con movilidad reducida", "Queremos fotos chistosas"],
    multi: true,
    textarea: true,
  },
];

// -------------------------------------------------------------------
//  PROMPT MAESTRO
// -------------------------------------------------------------------
function construirPromptMaestro(respuestas) {
  const ejemplos = EJEMPLOS_DINAMICAS.map((e, i) => `${i + 1}. ${e}`).join("\n");

  const detalles = PREGUNTAS
    .map((p) => {
      const v = (respuestas[p.id] || "").trim();
      return `- ${p.promptLabel}: ${v || "(sin especificar)"}`;
    })
    .join("\n");

  return (
    "EL PROPÓSITO DE ESTE CHAT ES CREAR DINÁMICAS FAMILIARES. " +
    "JUNTOS ENCONTRAREMOS Y PLANEAREMOS DINÁMICAS FAMILIARES PARA OCASIONES ESPECIALES CON LA FAMILIA. " +
    "\n\nMUY IMPORTANTE: RESPONDE SIEMPRE EN ESPAÑOL. TODAS TUS RESPUESTAS EN ESTE CHAT, DE PRINCIPIO A FIN, DEBEN ESTAR EN ESPAÑOL.\n\n" +
    "EJEMPLOS DE DINÁMICAS QUE HEMOS HECHO ANTERIORMENTE SON:\n\n" +
    ejemplos +
    "\n\nREGLA IMPORTANTE: SIEMPRE DEBE HABER ESPACIO PARA LA COMEDIA. " +
    "CADA DINÁMICA TIENE QUE INCLUIR MOMENTOS PARA REÍR: CHISTES, BROMAS, RETOS CHISTOSOS, CASTIGOS DIVERTIDOS Y SITUACIONES CÓMICAS, " +
    "SIEMPRE APTOS PARA TODA LA FAMILIA." +
    "\n\nEN ESTA OCASIÓN HAREMOS UNA DINÁMICA TOMANDO EN CUENTA LO SIGUIENTE:\n\n" +
    detalles +
    "\n\nRECUERDA: RESPONDE ÚNICAMENTE EN ESPAÑOL."
  );
}

window.MAMIU_PROMPT = { EJEMPLOS_DINAMICAS, PREGUNTAS, construirPromptMaestro };
