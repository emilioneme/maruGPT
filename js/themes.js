// ===================================================================
//  MariaEmergencias — Temas de colores
// ===================================================================
//  Cada tema define su paleta de colores (variables CSS).
//  `snow` (opcional) es el color de la nieve que cae en el fondo.
// ===================================================================
(function () {
  const THEMES = [
    {
      id: "nieve", name: "Nieve", dark: false, snow: "168, 190, 216",
      c: { bg: "#f7f7f8", main: "#ffffff", elev: "#ffffff", elev2: "#ececf0", border: "#dfdfe5", text: "#1f2023", muted: "#686a73", accent: "#26272b", accent2: "#4a4d57", accent3: "#4a4d57", on: "#ffffff" },
    },
    {
      id: "morado", name: "Morado", dark: true,
      c: { bg: "#170b29", main: "#1f1035", elev: "#2a1747", elev2: "#382160", border: "#46306e", text: "#f5efff", muted: "#b9a8d9", accent: "#a855f7", accent2: "#c084fc", accent3: "#ec4899", on: "#ffffff" },
    },
    {
      id: "navidad", name: "Navideño", dark: true,
      c: { bg: "#0b1a12", main: "#10241a", elev: "#173324", elev2: "#204630", border: "#2c5a40", text: "#fbf7ee", muted: "#b5c9b9", accent: "#dc2626", accent2: "#f87171", accent3: "#fbbf24", on: "#ffffff" },
    },
    {
      id: "halloween", name: "Halloween", dark: true,
      c: { bg: "#0c0911", main: "#130e1a", elev: "#1f1727", elev2: "#2c2036", border: "#3d2b4a", text: "#fff6ea", muted: "#c4b2cb", accent: "#f97316", accent2: "#fb923c", accent3: "#a855f7", on: "#1a0b00" },
    },
    {
      id: "genderreveal", name: "Gender Reveal", dark: false,
      c: { bg: "#fdf0f6", main: "#fbfaff", elev: "#ffffff", elev2: "#edf3ff", border: "#e4dcf0", text: "#2c2442", muted: "#7c7293", accent: "#ec4899", accent2: "#f472b6", accent3: "#3b82f6", on: "#ffffff" },
    },
    {
      id: "boda", name: "Bodas", dark: false,
      c: { bg: "#f4eee4", main: "#fbf8f2", elev: "#ffffff", elev2: "#f2eadc", border: "#e4d8c4", text: "#3a2e22", muted: "#8a7964", accent: "#b08544", accent2: "#c9a46c", accent3: "#d49a9a", on: "#ffffff" },
    },
    {
      id: "azul", name: "Azul", dark: true,
      c: { bg: "#08111f", main: "#0c182b", elev: "#13223b", elev2: "#1b2f50", border: "#283f66", text: "#eef4ff", muted: "#a2b4d3", accent: "#3b82f6", accent2: "#60a5fa", accent3: "#22d3ee", on: "#ffffff" },
    },
    {
      id: "amarillo", name: "Amarillo", dark: true,
      c: { bg: "#15120a", main: "#1c180d", elev: "#282212", elev2: "#373018", border: "#4a4021", text: "#fffbea", muted: "#d2c79a", accent: "#facc15", accent2: "#fde047", accent3: "#fb923c", on: "#1c1500" },
    },
    {
      id: "rojo", name: "Rojo", dark: true,
      c: { bg: "#18090b", main: "#200c0f", elev: "#2d1216", elev2: "#3e191e", border: "#552329", text: "#fff1f2", muted: "#d5a8ad", accent: "#ef4444", accent2: "#f87171", accent3: "#fb7185", on: "#ffffff" },
    },
    {
      id: "verde", name: "Verde", dark: true,
      c: { bg: "#07140d", main: "#0b1c13", elev: "#112b1d", elev2: "#193b28", border: "#224f36", text: "#ecfdf3", muted: "#9fc8b0", accent: "#22c55e", accent2: "#4ade80", accent3: "#a3e635", on: "#04210f" },
    },
    {
      id: "rosa", name: "Rosa", dark: true,
      c: { bg: "#1a0a14", main: "#230e1b", elev: "#311428", elev2: "#431c37", border: "#592649", text: "#fff0f7", muted: "#dbaecb", accent: "#ec4899", accent2: "#f472b6", accent3: "#f9a8d4", on: "#ffffff" },
    },
    {
      id: "naranja", name: "Naranja", dark: true,
      c: { bg: "#170d05", main: "#1f1209", elev: "#2d1a0d", elev2: "#3e2413", border: "#55331b", text: "#fff5eb", muted: "#d8b496", accent: "#f97316", accent2: "#fb923c", accent3: "#facc15", on: "#1f0e00" },
    },
  ];

  const KEY = "mamiu.theme.elegido";
  const DEFAULT = "nieve";

  // Antes el tema se guardaba aunque nadie lo eligiera, así que "morado"
  // (el default anterior) no cuenta como elección; los demás sí se respetan.
  const OLD_KEY = "mamiu.theme";
  const old = localStorage.getItem(OLD_KEY);
  if (old) {
    if (old !== "morado" && !localStorage.getItem(KEY)) localStorage.setItem(KEY, old);
    localStorage.removeItem(OLD_KEY);
  }

  function get(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  function current() {
    return get(localStorage.getItem(KEY) || DEFAULT);
  }

  function paint(t) {
    const r = document.documentElement;
    const map = {
      bg: "--bg", main: "--bg-main", elev: "--bg-elev", elev2: "--bg-elev-2", border: "--border",
      text: "--text", muted: "--text-muted", accent: "--accent", accent2: "--accent-2", accent3: "--accent-3", on: "--on-accent",
    };
    for (const [k, v] of Object.entries(map)) r.style.setProperty(v, t.c[k]);
    r.dataset.theme = t.id;
    r.dataset.mode = t.dark ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.c.bg);
    document.dispatchEvent(new CustomEvent("mamiu:theme", { detail: t }));
  }

  function apply(id) {
    const t = get(id);
    localStorage.setItem(KEY, t.id);
    paint(t);
    return t;
  }

  // Aplicar lo antes posible para evitar parpadeo
  paint(current());

  window.MAMIU_THEMES = { THEMES, get, current, apply };
})();
