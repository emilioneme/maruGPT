# MaruEmergencia

Un asistente tipo ChatGPT (pero morado) para **crear dinámicas familiares divertidas**.
Sitio 100% estático: HTML + CSS + JavaScript, hospedado en GitHub Pages. Usa modelos de [OpenRouter](https://openrouter.ai).

## ¿Cómo funciona?

1. Le picas a **Crear Nueva Dinámica**.
2. Contestas unas preguntas (cuántas personas, ocasión, tipo de experiencia, edades, lugar, notas). Puedes escribir o tocar las sugerencias.
3. Se crea una sesión nueva y se manda el **Prompt Maestro** con tus respuestas y ejemplos de dinámicas pasadas.
4. Platicas con MaruEmergencia para afinar la dinámica.

Las sesiones se guardan en el navegador (`localStorage`); cada persona ve las suyas.

## Estructura

```
index.html          Página principal
css/styles.css      Estilos
css/pitch.css       Estilos del Shark Tank Pitch
js/config.js        URL del Worker, modelo, temperatura
js/prompt.js        Prompt Maestro, ejemplos de dinámicas y preguntas
js/api.js           Conexión con el LLM (streaming)
js/markdown.js      Renderizador de Markdown
js/app.js           Lógica de la interfaz
js/themes.js        Temas de colores (12 paletas; "Nieve" es el default)
js/snow.js          Nieve que cae en el fondo
js/pitch.js         Diapositivas del Shark Tank Pitch
assets/             Logo y fotos
img/                Imágenes del pitch (sorprendidos.jpg = meme de la diapositiva 2)
worker/worker.js    Código del proxy para Cloudflare Workers (no se usa en Pages)
```

## Personalizar

- **Ejemplos de dinámicas:** edita `EJEMPLOS_DINAMICAS` en `js/prompt.js`.
- **Preguntas y sugerencias:** edita `PREGUNTAS` en `js/prompt.js`.
- **Temas:** edita o agrega paletas en `js/themes.js`.
- **Pitch:** cambia los textos de las diapositivas en `js/pitch.js`.
- **Modelo:** cambia `MODEL` en `js/config.js` (el Worker acepta modelos `:free` y los de `ALLOWED_PAID_MODELS`).

## Probar en tu compu

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000. Si todavía no tienes el Worker, entra a **Configuración** y pega una API key de OpenRouter (se guarda solo en tu navegador).

## Conexión con OpenRouter

La API key **no** va en este repositorio (GitHub la detectaría y OpenRouter la revocaría). Vive en un Cloudflare Worker (`worker/worker.js`) que funciona como intermediario. Después de configurarlo, pon su URL en `WORKER_URL` dentro de `js/config.js`.
