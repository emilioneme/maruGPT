// ===================================================================
//  MariaEmergencias — Nieve cayendo en el fondo
// ===================================================================
//  Se activa con los temas que tengan `snow: "r, g, b"` (el color de
//  los copos) en js/themes.js.
// ===================================================================
(function () {
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let flakes = [], w = 0, h = 0, raf = 0, last = 0, color = "";

  const flake = (y) => ({
    x: Math.random() * w,
    y,
    r: 1.5 + Math.random() * 3,
    v: 18 + Math.random() * 32,        // píxeles por segundo
    sway: 8 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    o: 0.35 + Math.random() * 0.45,
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.round((w * h) / 9000));
    flakes = Array.from({ length: n }, () => flake(Math.random() * h));
  }

  function draw(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.v * dt;
      if (f.y > h + 6) Object.assign(f, flake(-6));
      const x = f.x + Math.sin(now / 1800 + f.phase) * f.sway;
      ctx.fillStyle = `rgba(${color}, ${f.o})`;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  }

  function update() {
    cancelAnimationFrame(raf);
    color = window.MAMIU_THEMES.current().snow || "";
    const on = !!color && !still.matches;
    canvas.classList.toggle("hidden", !on);
    if (!on) return;
    resize();
    last = performance.now();
    raf = requestAnimationFrame(draw);
  }

  new ResizeObserver(() => { if (!canvas.classList.contains("hidden")) resize(); }).observe(canvas);
  document.addEventListener("mamiu:theme", update);
  still.addEventListener("change", update);
  update();
})();
