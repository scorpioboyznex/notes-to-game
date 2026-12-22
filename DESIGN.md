# DESIGN.md — notes-to-game (SOP Premium Awwwards v1.0, 22 Des 2026)

**Konsep satu kalimat:** Meja belajar jam 11 malam — catatan kertas fisik di atas meja gelap, dan kartu game adalah kertas yang sama terangkat, tepinya menyala biru saat disentuh.
Swap-test: hanya masuk akal untuk produk notes→game. Material = kertas + cahaya tepi.

**Keputusan berani:** kartu game kertas terang (#f4f1e8) menyebar miring ±1,5° di atas meja near-black, tanpa panel pembungkus — arena adalah permukaan meja itu sendiri. Template tidak akan mengambil ini.
**Sengaja TIDAK dilakukan:** pill, emoji ikon, glow panel, headline putih+cyan, eyebrow NO-X, 3-kolom fitur, gradient latar polos.

## Sistem
- **Tipografi:** Fraunces (display serif, light + italic aksen) · Archivo (UI grotesk) · IBM Plex Mono (isi catatan, HUD). Self-hosted woff2 subset latin di `public/fonts/`.
- **Warna (≤5+1):** meja #07090f · kertas #f4f1e8 · tinta #16181f · abu-meja #9aa3b2 · garis rgba(244,241,232,.14) · aksen neon #38bdf8 HANYA tepi kartu terpilih/match + satu garis cahaya (≤10%).
- **Bentuk:** satu bahasa radius kertas 6px; tombol persegi 4px; hairline 1px, bukan glow shadow. Bayangan = bayangan kontak kertas (hitam lembut), bukan cahaya berwarna.
- **Material:** grain halus (SVG turbulence), kertas bergaris + garis margin, selotip di lembar catatan, vignette + satu sumber cahaya lampu kiri-atas.
- **Motion score:** kertas masuk stagger 40ms easing keluar; hover kartu terangkat + melurus; salah = goyang kecil 240ms; match = tepi menyala; Memory flip 3D 480ms. Satu gerbang motion (pause + prefers-reduced-motion + hidden).
- **Mobile 375px dikomposisi:** meja vertikal, headline 2 baris terkontrol, lembar catatan ringkas, arena 2 kolom ≥64px, mode switcher sticky bawah.
- **Performa:** font total ±215KB, tanpa gambar hero, JS seperlunya. Target LCP <2,0s, CLS <0,05.
