(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);

  /* ---------- Nama tamu dari ?to=Nama ---------- */
  const params = new URLSearchParams(location.search);
  let guest = (params.get("to") || "").trim().slice(0, 40);
  if (!guest) guest = "Tamu Terhormat";
  $("guestName").textContent = guest;
  if ($("greet")) $("greet").textContent = "Halo, " + guest + "!";

  /* ---------- Teks dari CONFIG ---------- */
  document.title = "Undangan " + CONFIG.eventTitle + " - " + CONFIG.hostName;
  $("eventTitle").textContent = CONFIG.eventTitle;
  $("hostName").textContent = CONFIG.hostName;
  $("signHost").textContent = CONFIG.hostName;
  $("invText").textContent = CONFIG.invitationText;
  $("closingMsg").textContent = CONFIG.closingMessage;

  /* ---------- Tanggal (kalender bergaya elegan) ---------- */
  const date = new Date(CONFIG.eventDate + "T12:00:00+07:00");
  const tz = { timeZone: "Asia/Jakarta" };
  $("dMonYear").textContent = new Intl.DateTimeFormat("id-ID", Object.assign({ month: "long", year: "numeric" }, tz)).format(date);
  $("dDay").textContent = new Intl.DateTimeFormat("id-ID", Object.assign({ day: "numeric" }, tz)).format(date);
  $("dDow").textContent = new Intl.DateTimeFormat("id-ID", Object.assign({ weekday: "long" }, tz)).format(date);

  /* ---------- Tempat & Lokasi ---------- */
  $("dPlace").textContent = CONFIG.venueName;
  if (CONFIG.venueAddress) {
    $("dAddress").textContent = CONFIG.venueAddress;
    $("dAddress").hidden = false;
  }
  const mapBtn = $("mapBtn");
  if (CONFIG.mapsLink) {
    mapBtn.href = CONFIG.mapsLink;
    mapBtn.hidden = false;
  } else {
    mapBtn.parentElement.hidden = true;
  }

  /* ---------- Galeri Foto Keluarga ---------- */
  const familySection = $("familySection");
  const photoGallery = $("photoGallery");
  const familyCaption = $("familyCaption");
  const photos = Array.isArray(CONFIG.familyPhotos)
    ? CONFIG.familyPhotos.filter(Boolean)
    : (CONFIG.familyPhoto ? [CONFIG.familyPhoto] : []);

  if (!photos.length) {
    familySection.hidden = true;
  } else {
    familyCaption.textContent = CONFIG.familyCaption || "";
    function makeFrame(src, alt) {
      const frame = document.createElement("div");
      frame.className = "photo-frame";
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      img.loading = "lazy";
      frame.appendChild(img);
      return frame;
    }

    // Foto pertama tampil penuh di atas
    photoGallery.appendChild(makeFrame(photos[0], "Foto Keluarga " + CONFIG.hostName));

    // Foto tambahan tampil rapi 2 kolom sejajar di bawahnya (tanpa tumpang tindih)
    if (photos.length > 1) {
      const row = document.createElement("div");
      row.className = "photo-row";
      photos.slice(1).forEach(function (src, idx) {
        row.appendChild(makeFrame(src, "Foto Keluarga " + CONFIG.hostName + " (" + (idx + 2) + ")"));
      });
      photoGallery.appendChild(row);
    }
  }

  /* ---------- Buka undangan + musik ---------- */
  const musicBtn = $("musicBtn");
  function syncMusicBtn() {
    const on = NatalMusic.isPlaying();
    musicBtn.classList.toggle("playing", on);
    musicBtn.classList.toggle("muted", !on);
  }

  $("openBtn").addEventListener("click", function () {
    $("cover").classList.add("hide");
    $("invitation").hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    if (typeof SantaFlight !== "undefined") SantaFlight.start();
    NatalMusic.start();
    syncMusicBtn();
  });

  musicBtn.addEventListener("click", function () {
    NatalMusic.toggle();
    syncMusicBtn();
  });
})();
