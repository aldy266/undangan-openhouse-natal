/* ==========================================================
   CONFIG - Edit data undangan HANYA di file ini.
   Bagian bertanda  >>> ISI  <<<  boleh diisi kalau sudah ada datanya.
   ========================================================== */
const CONFIG = {
  hostName: "Bpk Pardi & Ibu Marjana",
  eventTitle: "Open House Natal 2026",

  // Tanggal acara (acara mulai besok: 25 Desember 2026)
  eventDate: "2026-12-25",

  // Tempat acara
  venueName: "Kediaman Bpk Pardi & Ibu Marjana",
  // >>> ISI <<< alamat lengkap (kosongkan "" jika belum ada, baris alamat otomatis disembunyikan)
  venueAddress: "(Kebun Lemon)",
  // >>> ISI <<< link Google Maps (kosongkan "" jika belum ada, tombol otomatis disembunyikan)
  mapsLink: "",

  // Foto keluarga: taruh file foto di folder assets/images/ (contoh: keluarga.jpg)
  // Kosongkan ("") jika tidak ingin menampilkan bingkai foto.
  familyPhoto: "assets/images/keluarga.jpg",
  familyCaption: "Keluarga Bpk Pardi & Ibu Marjana",

  // Musik latar:
  //  - "" (kosong)  => medley musik Natal bawaan (Jingle Bells, Silent Night, We Wish You a Merry Christmas)
  //  - "assets/music/natal.mp3" => memakai file mp3 Anda sendiri (taruh di folder assets/music)
  musicFile: "",

  invitationText:
    "Dengan penuh sukacita dan rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam acara Open House Natal di kediaman kami. Kiranya kebersamaan ini membawa kehangatan, tawa, dan damai Natal bagi kita semua.",

  closingMessage:
    "Kiranya damai dan kasih Natal senantiasa menyertai keluarga kita semua. Terima kasih atas kehadiran dan doa yang tulus."
};
