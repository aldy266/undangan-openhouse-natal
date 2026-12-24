/* Sinterklas terbang dinamis:
   - Jalur acak: bisa kanan -> kiri atau kiri -> kanan (otomatis berbalik menghadap arah terbang)
   - Sudut diagonal halus (menanjak, menurun, atau mendatar) + ayunan lembut
   - Ikut saat halaman di-scroll (position: fixed), otomatis meredup halus saat di area baca agar tidak mengganggu
   - Ukuran & kecepatan otomatis menyesuaikan layar HP, tablet, dan laptop */
const SantaFlight = (function () {
  const stage = document.getElementById("santaStage");
  const flyer = document.getElementById("santaFlyer");
  if (!stage || !flyer) return { start: function () {} };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let started = false;
  let rafId = null;
  let waitTimer = null;

  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function updateScrollState() {
    const scrolled = window.scrollY > window.innerHeight * 0.35;
    stage.classList.toggle("scrolled", scrolled);
  }

  function pickRoute() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = flyer.getBoundingClientRect().width || Math.min(300, vw * 0.48);
    const h = flyer.getBoundingClientRect().height || w * 0.35;
    const margin = Math.max(40, w * 0.18);

    // Arah acak: -1 (kanan -> kiri) atau +1 (kiri -> kanan)
    const dir = Math.random() < 0.5 ? -1 : 1;
    const startX = dir === -1 ? vw + margin : -w - margin;
    const endX = dir === -1 ? -w - margin : vw + margin;

    const scrolled = window.scrollY > vh * 0.35;
    let startY, endY;

    if (!scrolled) {
      // Di halaman atas (langit malam): bebas di jalur atas & diagonal ringan
      startY = rand(vh * 0.03, vh * 0.24);
      endY = clamp(startY + rand(-vh * 0.14, vh * 0.16), vh * 0.02, vh * 0.34);
    } else {
      // Saat di-scroll: utamakan tepi atas atau bawah, atau diagonal tipis agar tidak menghalangi teks/foto
      const mode = Math.random();
      if (mode < 0.52) {
        // Jalur atas
        startY = rand(vh * 0.03, vh * 0.15);
        endY = clamp(startY + rand(-vh * 0.07, vh * 0.10), vh * 0.02, vh * 0.22);
      } else if (mode < 0.82) {
        // Jalur bawah
        const maxBottom = Math.max(vh * 0.68, vh - h - 24);
        startY = rand(vh * 0.72, maxBottom);
        endY = clamp(startY + rand(-vh * 0.12, vh * 0.06), vh * 0.62, maxBottom);
      } else {
        // Diagonal melintas lembut
        const goDown = Math.random() < 0.5;
        startY = goDown ? rand(vh * 0.04, vh * 0.18) : rand(vh * 0.68, Math.max(vh * 0.7, vh - h - 24));
        endY = goDown ? rand(vh * 0.56, Math.max(vh * 0.62, vh - h - 24)) : rand(vh * 0.04, vh * 0.20);
      }
    }

    const dx = endX - startX;
    const dy = endY - startY;
    const dist = Math.hypot(dx, dy);
    // Kecepatan adaptif: lebih kalem di layar besar, pas di layar HP
    const speed = vw < 520 ? rand(72, 95) : rand(105, 138);
    const duration = clamp((dist / speed) * 1000, 9500, 21000);

    // Sudut kemiringan mengikuti arah jalur (dibatasi agar selalu tampak alami)
    const rawAngle = dir === -1
      ? Math.atan2(-dy, -dx) * (180 / Math.PI)
      : Math.atan2(dy, dx) * (180 / Math.PI);
    const baseTilt = clamp(rawAngle, -16, 16);

    return {
      dir: dir,
      startX: startX,
      endX: endX,
      startY: startY,
      endY: endY,
      duration: duration,
      baseTilt: baseTilt,
      bobAmp: rand(7, 14),
      bobCycles: rand(2.2, 3.6)
    };
  }

  function launchPass() {
    const r = pickRoute();
    const t0 = performance.now();
    flyer.style.visibility = "visible";

    function step(now) {
      const p = (now - t0) / r.duration;
      if (p >= 1) {
        flyer.style.visibility = "hidden";
        // Jeda singkat acak sebelum lintasan berikutnya
        waitTimer = setTimeout(launchPass, rand(1800, 4200));
        return;
      }

      const x = r.startX + (r.endX - r.startX) * p;
      const wave = Math.sin(p * Math.PI * 2 * r.bobCycles);
      const y = r.startY + (r.endY - r.startY) * p + wave * r.bobAmp;
      const tilt = r.baseTilt + Math.cos(p * Math.PI * 2 * r.bobCycles) * 2.2;
      const flip = r.dir === 1 ? -1 : 1;

      flyer.style.transform =
        "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) " +
        "rotate(" + tilt.toFixed(2) + "deg) scaleX(" + flip + ")";

      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (started) return;
    started = true;
    stage.hidden = false;
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (reduced) {
      flyer.style.visibility = "visible";
      flyer.style.transform = "translate3d(18px, 18px, 0)";
      return;
    }

    waitTimer = setTimeout(launchPass, 600);
  }

  return { start: start };
})();
