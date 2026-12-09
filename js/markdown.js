// ===================================================================
//  Mini renderizador de Markdown (seguro: escapa HTML primero)
//  Soporta: encabezados, negritas, cursivas, código, bloques de código,
//  listas (con viñetas y numeradas), citas, líneas horizontales,
//  tablas sencillas y enlaces.
// ===================================================================
(function () {
  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inline(text) {
    // text ya viene escapado
    const codes = [];
    text = text.replace(/`([^`]+)`/g, (_, c) => {
      codes.push(c);
      return `\u0000${codes.length - 1}\u0000`;
    });
    text = text
      .replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/__([^_]+)__/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
      .replace(/(^|[^\w])_([^_\s][^_]*)_(?!\w)/g, "$1<em>$2</em>")
      .replace(/~~([^~]+)~~/g, "<del>$1</del>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    text = text.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[+i]}</code>`);
    return text;
  }

  function isTableSep(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
  }

  function splitRow(line) {
    let l = line.trim();
    if (l.startsWith("|")) l = l.slice(1);
    if (l.endsWith("|")) l = l.slice(0, -1);
    return l.split("|").map((c) => inline(c.trim()));
  }

  function render(src) {
    const lines = escapeHtml(src.replace(/\r\n/g, "\n")).split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Bloque de código
      const fence = line.match(/^\s*```(.*)$/);
      if (fence) {
        const buf = [];
        i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push(`<pre><code>${buf.join("\n")}</code></pre>`);
        continue;
      }

      // Línea vacía
      if (/^\s*$/.test(line)) { i++; continue; }

      // Encabezado
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        const lvl = Math.min(h[1].length + 1, 6); // h1→h2 para no gritar tanto
        out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
        i++;
        continue;
      }

      // Línea horizontal
      if (/^\s*([-*_])\s*\1\s*\1[\s\1]*$/.test(line)) { out.push("<hr>"); i++; continue; }

      // Tabla
      if (line.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const head = splitRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && !/^\s*$/.test(lines[i])) rows.push(splitRow(lines[i++]));
        out.push(
          '<div class="table-wrap"><table><thead><tr>' +
            head.map((c) => `<th>${c}</th>`).join("") +
            "</tr></thead><tbody>" +
            rows.map((r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>").join("") +
            "</tbody></table></div>"
        );
        continue;
      }

      // Cita
      if (/^\s*&gt;\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*&gt;\s?/.test(lines[i])) buf.push(lines[i++].replace(/^\s*&gt;\s?/, ""));
        out.push(`<blockquote>${render_unescaped(buf.join("\n"))}</blockquote>`);
        continue;
      }

      // Listas (con anidación sencilla por indentación)
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        out.push(renderList());
        continue;
      }

      // Párrafo
      const buf = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(#{1,6})\s+/.test(lines[i]) &&
        !/^\s*```/.test(lines[i]) &&
        !/^\s*([-*+]|\d+[.)])\s+/.test(lines[i]) &&
        !/^\s*&gt;/.test(lines[i])
      ) buf.push(inline(lines[i++]));
      out.push(`<p>${buf.join("<br>")}</p>`);
    }

    function renderList() {
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if (!m) {
          // continuación de un elemento (línea indentada, no vacía)
          if (items.length && /^\s{2,}\S/.test(lines[i])) {
            items[items.length - 1].text += "<br>" + inline(lines[i].trim());
            i++;
            continue;
          }
          // línea vacía seguida de más lista → continuar
          if (/^\s*$/.test(lines[i]) && i + 1 < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i + 1])) { i++; continue; }
          break;
        }
        items.push({ indent: m[1].replace(/\t/g, "    ").length, ordered: /\d/.test(m[2]), start: parseInt(m[2], 10), text: inline(m[3]) });
        i++;
      }
      return buildTree(items, 0, items.length);
    }

    function buildTree(items, from, to) {
      if (from >= to) return "";
      const base = items[from].indent;
      const ordered = items[from].ordered;
      const start = items[from].start;
      let html = ordered ? `<ol${start && start !== 1 ? ` start="${start}"` : ""}>` : "<ul>";
      let k = from;
      while (k < to) {
        const it = items[k];
        let j = k + 1;
        while (j < to && items[j].indent > base) j++;
        html += `<li>${it.text}${buildTree(items, k + 1, j)}</li>`;
        k = j;
      }
      return html + (ordered ? "</ol>" : "</ul>");
    }

    return out.join("\n");
  }

  // Para citas: el texto ya está escapado; lo renderizamos sin re-escapar.
  function render_unescaped(escaped) {
    const tmp = document.createElement("textarea");
    tmp.innerHTML = escaped;
    return render(tmp.value);
  }

  window.renderMarkdown = render;
})();
