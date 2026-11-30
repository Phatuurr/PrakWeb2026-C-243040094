# PANDUAN MEMASUKKAN GAMBAR POSTER ANIME

Template tampilan gambar poster anime telah disiapkan pada proyek **AniNexus**.

## 1. Lokasi Penyimpanan File Gambar
Taruh file gambar anime Anda (format `.jpg`, `.png`, atau `.webp`) di folder:
```text
praktikum-web-modul3-anime/public/anime/
```
*(Jika folder `anime/` belum ada di dalam `public/`, buat folder baru bernama `anime`)*.

---

## 2. Nama File & Hubungannya di Kode
Buka berkas data:
[`data/anime.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/data/anime.js)

Tiap objek anime memiliki properti `gambar`. Ganti nilai `gambar` tersebut mengarah ke file Anda:

| ID Anime | Judul Anime | Rekomendasi Nama File di `public/anime/` | Nilai di `data/anime.js` |
| :--- | :--- | :--- | :--- |
| `frieren-beyond-journeys-end` | Frieren: Beyond Journey's End | `frieren.jpg` | `gambar: '/anime/frieren.jpg'` |
| `jujutsu-kaisen` | Jujutsu Kaisen: Shibuya Incident | `jujutsu.jpg` | `gambar: '/anime/jujutsu.jpg'` |
| `demon-slayer` | Demon Slayer: Hashira Training | `demon-slayer.jpg` | `gambar: '/anime/demon-slayer.jpg'` |
| `spy-x-family` | SPY x FAMILY | `spy-family.jpg` | `gambar: '/anime/spy-family.jpg'` |
| `bocchi-the-rock` | Bocchi the Rock! | `bocchi.jpg` | `gambar: '/anime/bocchi.jpg'` |
| `steins-gate` | Steins;Gate | `steins-gate.jpg` | `gambar: '/anime/steins-gate.jpg'` |

---

## 3. Fitur Template Gambar yang Telah Diterapkan
- **Default Placeholder Poster**: Jika Anda belum memasukkan gambar sendiri, sistem secara otomatis menampilkan gambar placeholder SVG futuristik bertuliskan *"POSTER ANIME"* (`/placeholder-anime.svg`).
- **Rasio Poster Responsif**: Gambar dibuat dengan format poster anime (`object-fit: cover`) lengkap dengan efek zoom halus saat kursor diarahkan (*hover zoom effect*).
- **Badge Rating Mengambang**: Nilai bintang dan skor (misal `★ 9.35`) otomatis berada di sudut kanan atas poster dengan efek *glassmorphism blur*.
- **Tersedia di Halaman Detail**: Pada rute `/anime/[id]`, poster tampil berukuran lebih besar di samping judul anime.

