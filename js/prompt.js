// ===================================================================
//  MamiuGPT — Prompt Maestro y preguntas iniciales
// ===================================================================

// -------------------------------------------------------------------
//  EJEMPLOS DE DINÁMICAS QUE HEMOS HECHO ANTES
//  ✏️  Reemplaza estos ejemplos con los tuyos. Uno por elemento.
//      Puedes escribir tanto detalle como quieras en cada uno.
// -------------------------------------------------------------------
const EJEMPLOS_DINAMICAS = [
  "EJEMPLO 1 (reemplázame): Intercambio de regalos con dados — cada quien trae un regalo, se tiran dados por turnos y según el número robas, intercambias o te quedas.",
  "EJEMPLO 2 (reemplázame): Lotería familiar personalizada — las cartas son fotos y anécdotas de la familia en lugar de las figuras clásicas.",
  "EJEMPLO 3 (reemplázame): Concurso de mímica por equipos de generaciones (abuelos vs. papás vs. nietos) con películas y canciones de cada época.",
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
    id: "notas",
    label: "Notas específicas",
    promptLabel: "Notas específicas",
    placeholder: "Ej. El abuelo no puede estar mucho tiempo de pie, tenemos 30 minutos, presupuesto bajo…",
    suggestions: ["Presupuesto bajo", "Menos de 30 minutos", "Sin alcohol", "Hay personas con movilidad reducida", "Queremos fotos chistosas"],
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
    "EJEMPLOS DE DINÁMICAS QUE HEMOS HECHO ANTERIORMENTE SON:\n\n" +
    ejemplos +
    "\n\nEN ESTA OCASIÓN HAREMOS UNA DINÁMICA TOMANDO EN CUENTA LO SIGUIENTE:\n\n" +
    detalles
  );
}

window.MAMIU_PROMPT = { EJEMPLOS_DINAMICAS, PREGUNTAS, construirPromptMaestro };
