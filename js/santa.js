/* Sinterklas terbang dinamis + menjatuhkan kado Natal interaktif:
   - Jalur acak: kanan -> kiri atau kiri -> kanan, diagonal lembut + ayunan alami
   - Ikut saat halaman di-scroll, meredup halus di area baca agar tidak mengganggu
   - Menjatuhkan 1-2 kado kecil tiap lintasan yang melayang turun & memudar rapi
   - Bila kado disentuh/diklik: meletus jadi percikan bintang emas + ucapan Natal singkat */
const SantaFlight = (function () {
  const stage = document.getElementById("santaStage");
  const flyer = document.getElementById("santaFlyer");
  const giftLayer = document.getElementById("giftLayer");
  if (!stage || !flyer) return { start: function () {} };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let started = false;
  let wishIdx = 0;

  const WISHES = [
    "Selamat Natal!",
    "Damai & Sukacita",
    "Tuhan Memberkati",
    "Kasih Natal Menyertai",
    "Penuh Berkat & Tawa"
  ];

  const PALETTES = [
    { box: "#cf2236", boxDark: "#8f1222", ribbon: "#f5d06d" }, // Merah pita emas
    { box: "#1a784a", boxDark: "#0f4e2f", ribbon: "#f5d06d" }, // Hijau pinus pita emas
    { box: "#e2ba5b", boxDark: "#b38326", ribbon: "#b81d31" }  // Emas pita merah
  ];

  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function updateScrollState() {
    const scrolled = window.scrollY > window.innerHeight * 0.35;
    stage.classList.toggle("scrolled", scrolled);
    if (giftLayer) giftLayer.classList.toggle("scrolled", scrolled);
  }

  function giftSvg(p) {
    return (
      '<svg viewBox="0 0 40 44" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M20 12 Q12 3 8 8 Q10 14 20 13 Z M20 12 Q28 3 32 8 Q30 14 20 13 Z" fill="' + p.ribbon + '"/>' +
        '<rect x="4" y="13" width="32" height="7" rx="2.5" fill="' + p.box + '"/>' +
        '<rect x="6" y="20" width="28" height="20" rx="2.5" fill="' + p.boxDark + '"/>' +
        '<rect x="6" y="20" width="14" height="20" rx="2" fill="' + p.box + '"/>' +
        '<rect x="17.5" y="13" width="5" height="27" fill="' + p.ribbon + '"/>' +
        '<rect x="6" y="27" width="28" height="4.5" fill="' + p.ribbon + '"/>' +
        '<circle cx="20" cy="12.5" r="2.6" fill="#fff3c2"/>' +
      '</svg>'
    );
  }

  function popGift(x, y) {
    if (!giftLayer) return;
    const vw = window.innerWidth;
    const cx = clamp(x, 86, vw - 86);
    const cy = clamp(y, 56, window.innerHeight - 60);

    // 8 percikan bintang emas menyebar
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + rand(-0.25, 0.25);
      const dist = rand(26, 52);
      const sp = document.createElement("span");
      sp.className = "gift-spark";
      sp.style.left = x + "px";
      sp.style.top = y + "px";
      sp.style.setProperty("--sx", (Math.cos(ang) * dist).toFixed(1) + "px");
      sp.style.setProperty("--sy", (Math.sin(ang) * dist).toFixed(1) + "px");
      giftLayer.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 780);
    }

    // Ucapan singkat melayang naik
    const wish = document.createElement("div");
    wish.className = "gift-wish";
    wish.textContent = WISHES[wishIdx % WISHES.length];
    wishIdx++;
    wish.style.left = cx + "px";
    wish.style.top = cy + "px";
    giftLayer.appendChild(wish);
    setTimeout(function () { wish.remove(); }, 1900);
  }

  function dropGift(startX, startY) {
    if (!giftLayer || reduced) return;
    // Batasi maksimal 3 kado aktif bersamaan agar layar selalu rapi
    if (giftLayer.querySelectorAll(".gift-drop").length >= 3) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-drop";
    btn.setAttribute("aria-label", "Buka kado Natal");
    btn.innerHTML = giftSvg(PALETTES[Math.floor(Math.random() * PALETTES.length)]);
    giftLayer.appendChild(btn);

    const t0 = performance.now();
    const vh = window.innerHeight;
    const dur = rand(4600, 6200);
    const fallDist = Math.min(vh * 0.68, Math.max(240, vh - startY - 30));
    const swayAmp = rand(14, 28);
    const swaySpeed = rand(1.4, 2.3);
    const rotAmp = rand(9, 16);
    const phase = rand(0, Math.PI * 2);
    let alive = true;
    let curX = startX, curY = startY;

    btn.addEventListener("click", function (e) {
      if (!alive) return;
      e.stopPropagation();
      alive = false;
      btn.remove();
      popGift(curX + 18, curY + 18);
    });

    function animate(now) {
      if (!alive) return;
      const p = (now - t0) / dur;
      if (p >= 1) {
        alive = false;
        btn.remove();
        return;
      }

      // Melayang pelan ke bawah sambil bergoyang lembut
      curX = startX + Math.sin(p * Math.PI * 2 * swaySpeed + phase) * swayAmp;
      curY = startY + fallDist * p;
      const rot = Math.sin(p * Math.PI * 2 * swaySpeed + phase) * rotAmp;
      const alpha = p < 0.12 ? p / 0.12 : (p > 0.72 ? (1 - p) / 0.28 : 1);
      const scale = p < 0.12 ? 0.65 + (p / 0.12) * 0.35 : 1;

      btn.style.opacity = alpha.toFixed(2);
      btn.style.transform =
        "translate3d(" + curX.toFixed(1) + "px," + curY.toFixed(1) + "px,0) " +
        "rotate(" + rot.toFixed(1) + "deg) scale(" + scale.toFixed(2) + ")";

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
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
      startY = rand(vh * 0.03, vh * 0.22);
      endY = clamp(startY + rand(-vh * 0.12, vh * 0.14), vh * 0.02, vh * 0.30);
    } else {
      const mode = Math.random();
      if (mode < 0.55) {
        startY = rand(vh * 0.03, vh * 0.15);
        endY = clamp(startY + rand(-vh * 0.07, vh * 0.09), vh * 0.02, vh * 0.22);
      } else if (mode < 0.82) {
        const maxBottom = Math.max(vh * 0.66, vh - h - 24);
        startY = rand(vh * 0.68, maxBottom);
        endY = clamp(startY + rand(-vh * 0.10, vh * 0.05), vh * 0.58, maxBottom);
      } else {
        const goDown = Math.random() < 0.5;
        startY = goDown ? rand(vh * 0.04, vh * 0.18) : rand(vh * 0.62, Math.max(vh * 0.65, vh - h - 24));
        endY = goDown ? rand(vh * 0.52, Math.max(vh * 0.58, vh - h - 24)) : rand(vh * 0.04, vh * 0.18);
      }
    }

    const dx = endX - startX;
    const dy = endY - startY;
    const dist = Math.hypot(dx, dy);
    const speed = vw < 520 ? rand(72, 95) : rand(105, 138);
    const duration = clamp((dist / speed) * 1000, 9500, 21000);

    const rawAngle = dir === -1
      ? Math.atan2(-dy, -dx) * (180 / Math.PI)
      : Math.atan2(dy, dx) * (180 / Math.PI);

    // Pilih 1 atau 2 titik jatuhnya kado di bagian tengah layar
    const drops = Math.random() < 0.55
      ? [rand(0.28, 0.44), rand(0.56, 0.72)]
      : [rand(0.36, 0.62)];

    return {
      dir: dir,
      w: w,
      h: h,
      startX: startX,
      endX: endX,
      startY: startY,
      endY: endY,
      duration: duration,
      baseTilt: clamp(rawAngle, -16, 16),
      bobAmp: rand(7, 14),
      bobCycles: rand(2.2, 3.6),
      drops: drops.map(function (at) { return { at: at, done: false }; })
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
        setTimeout(launchPass, rand(1800, 4000));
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

      // Jatuhkan kado dari posisi karung di kereta Sinterklas
      for (let i = 0; i < r.drops.length; i++) {
        const d = r.drops[i];
        if (!d.done && p >= d.at) {
          d.done = true;
          const sackX = x + r.w * (r.dir === -1 ? 0.78 : 0.22) - 16;
          const sackY = y + r.h * 0.58;
          if (sackX > 20 && sackX < window.innerWidth - 54 && sackY < window.innerHeight - 120) {
            dropGift(sackX, sackY);
          }
        }
      }

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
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

    setTimeout(launchPass, 600);
  }

  return { start: start };
})();
