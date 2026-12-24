# Undangan Open House Natal 2026 - Bpk Pardi & Ibu Marjana

Undangan satu halaman, ringan, tanpa framework, tanpa foto eksternal. Menggunakan ilustrasi vektor pohon Natal berlampu, Sinterklas terbang dengan rusa, bola hias gantung, tekstur beludru dan kertas linen, salju tiga lapis, serta musik Natal bawaan.

## Struktur
```
openhouse-natal/
├── index.html        # kerangka halaman dan ilustrasi SVG (pohon Natal, Sinterklas, ornamen)
├── config.js         # SEMUA data acara (edit di sini)
├── css/style.css     # tampilan bertekstur, efek emas foil, dan animasi
├── js/
│   ├── main.js       # nama tamu, tanggal, tempat, buka undangan
│   ├── music.js      # musik latar (medley Natal / mp3 sendiri)
│   └── snow.js       # salju 3 lapis (jauh, tengah, bokeh dekat)
└── assets/
    ├── images/       # taruh foto keluarga di sini (keluarga.jpg)
    └── music/        # taruh natal.mp3 di sini (opsional)
```

## Yang bisa diisi di `config.js`
| Field | Keterangan |
|---|---|
| `venueAddress` | Alamat lengkap (kosong = baris alamat disembunyikan) |
| `mapsLink` | Link Google Maps (kosong = tombol "Lihat Lokasi" disembunyikan) |
| `familyPhoto` | Path foto keluarga, bawaan `assets/images/keluarga.jpg` (kosong = bingkai foto disembunyikan) |
| `familyCaption` | Keterangan singkat di bawah foto keluarga |

## Menjalankan di VS Code
Pasang ekstensi **Live Server**, klik kanan `index.html`, pilih *Open with Live Server*. Atau buka `index.html` langsung di browser.

## Link personal per tamu
Tambahkan `?to=Nama` di akhir link, spasi ditulis `%20`:
```
https://domain-anda/?to=Bapak%20Budi
```

## Musik
- Bawaan: aransemen **Mini Orkestra Natal** (Grand Piano + Warm Strings + Cello bass + Celesta + Sleigh Bells halus) memainkan medley *Silent Night*, *We Wish You a Merry Christmas*, dan *Jingle Bells* langsung di browser.
- Mau rekaman asli: taruh `natal.mp3` di `assets/music/`, lalu isi `musicFile: "assets/music/natal.mp3"` di `config.js`.
- Musik mulai saat tamu menekan "Buka Undangan" (aturan browser), dan bisa dimatikan lewat tombol di pojok kanan bawah.

## Deploy gratis
Seret folder ke https://app.netlify.com/drop, lalu ganti nama situs agar mudah dibaca.
