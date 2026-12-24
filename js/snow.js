/* Salju realistis: 3 lapisan kedalaman (jauh, tengah, dekat/bokeh) dengan angin dan hembusan.
   Mati otomatis jika pengguna memilih "reduce motion". */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, flakes = [];

  function makeSprite(size, solid) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(solid, "rgba(255,255,255,0.9)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  const sharp = makeSprite(64, 0.45);   // kepingan jelas
  const soft = makeSprite(64, 0.0);     // bokeh lembut (dekat kamera)

  const LAYERS = [
    { count: 80, size: [2.5, 5],   speed: [0.5, 1.0], alpha: [0.45, 0.75], sprite: sharp, sway: 0.3 },
    { count: 45, size: [5, 9],     speed: [1.1, 1.8], alpha: [0.6, 0.9],   sprite: sharp, sway: 0.6 },
    { count: 9,  size: [18, 34],   speed: [2.4, 3.6], alpha: [0.12, 0.28], sprite: soft,  sway: 0.9 }
  ];

  const rand = (a, b) => a + Math.random() * (b - a);

  function build() {
    const scale = Math.min(1, Math.max(0.45, w / 1000));
    flakes = [];
    LAYERS.forEach((L) => {
      const n = Math.round(L.count * scale);
      for (let i = 0; i < n; i++) {
        flakes.push({
          L: L,
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(L.size[0], L.size[1]) / 2,
          vy: rand(L.speed[0], L.speed[1]),
          a: rand(L.alpha[0], L.alpha[1]),
          ph: Math.random() * Math.PI * 2,
          fr: rand(0.004, 0.012)
        });
      }
    });
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  let t = 0;
  function frame() {
    t += 1;
    ctx.clearRect(0, 0, w, h);
    // angin pelan + hembusan sesekali
    const wind = Math.sin(t * 0.004) * 0.5 + Math.max(0, Math.sin(t * 0.0011)) * 1.4;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.ph += f.fr;
      f.y += f.vy;
      f.x += Math.sin(f.ph) * f.L.sway + wind * (f.r > 8 ? 1.4 : 0.7 + f.r * 0.05);
      if (f.y - f.r > h) { f.y = -f.r * 2; f.x = Math.random() * w; }
      if (f.x > w + f.r) f.x = -f.r;
      else if (f.x < -f.r) f.x = w + f.r;
      ctx.globalAlpha = f.a;
      ctx.drawImage(f.L.sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  frame();
})();
