# LAPORAN PRAKTIKUM WEB — MODUL 3
## PENGALAMAN NEXT.JS 16 & APP ROUTER (TUGAS TERSTRUKTUR)

- **Topik Proyek:** Direktori & Katalog Rekomendasi Anime (**AniNexus**)
- **Teknologi:** Next.js 16 (App Router), React 19, Tailwind CSS
- **Nama Praktikan:** Muhammad Fatur Rahman
- **NPM:** 243040004
- **Program Studi / Kelas:** Teknik Informatika — Praktikum Pemrograman Web

---

## 1. Arsitektur Folder Proyek
Proyek berada di folder `praktikum-web-modul3-anime/` dengan struktur:
```text
praktikum-web-modul3-anime/
├── app/
│   ├── layout.js              (Root Layout)
│   ├── page.js                (Halaman 1: Beranda)
│   ├── jadwal/
│   │   └── page.js            (Halaman 2: Jadwal Musim)
│   ├── tentang/
│   │   └── page.js            (Halaman 3: Tentang Web)
│   ├── anime/
│   │   ├── layout.js          (Nested Layout khusus rute /anime)
│   │   ├── page.js            (Halaman 4: Katalog Anime)
│   │   └── [id]/
│   │       └── page.js        (Dynamic Route dengan await params)
│   ├── not-found.js           (Custom 404 Page)
│   └── globals.css            (Konfigurasi tema & style global)
├── components/
│   ├── Navbar.jsx             (Client Component navigasi dengan usePathname)
│   ├── KatalogFilter.jsx      (Client Component filter genre & search)
│   └── TombolBookmark.jsx     (Client Component interaktif favorit/watchlist)
├── data/
│   └── anime.js               (Data lokal daftar anime)
├── package.json
└── jsconfig.json
```

---

## 2. Pemenuhan Kriteria Rubrik Penilaian Modul 3

| Kriteria Modul 3 | Implementasi pada AniNexus | Berkas Kode |
| :--- | :--- | :--- |
| **Root Layout + Active Link** | Membungkus seluruh aplikasi dengan `<Navbar>` dan `<footer>`, menu aktif dideteksi dengan `usePathname()`. | [`app/layout.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/layout.js), [`components/Navbar.jsx`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/components/Navbar.jsx) |
| **Minimal 3 Halaman Statis** | 1. `/` (Beranda)<br>2. `/jadwal` (Jadwal Musim)<br>3. `/tentang` (Tentang Web) | [`app/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/page.js), [`app/jadwal/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/jadwal/page.js), [`app/tentang/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/tentang/page.js) |
| **1 Nested Layout** | Banner informasi database anime yang hanya tampil pada rute `/anime` dan `/anime/[id]`. | [`app/anime/layout.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/anime/layout.js) |
| **1 Dynamic Route `[id]/page.js`** | Rute dinamis detail anime membaca parameter secara asinkron `const { id } = await params;` sesuai standar Next.js 16. | [`app/anime/[id]/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/anime/[id]/page.js) |
| **Custom 404 `not-found.js`** | Tampilan error 404 bertema futuristik saat URL salah atau fungsi `notFound()` terpanggil. | [`app/not-found.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul3-anime/app/not-found.js) |
| **Minimal 1 Client Component** | 1. `Navbar.jsx` (`usePathname`)<br>2. `KatalogFilter.jsx` (`useState` untuk filter & search)<br>3. `TombolBookmark.jsx` (`useState` untuk bookmark/counter) | Folder `components/` |

---

## 3. Panduan Pengujian & Pengambilan Screenshot

Jalankan perintah berikut di terminal:
```bash
cd "c:\Kuliah\Praktikum Web\PraktikumWeb\praktikum-web-modul3-anime"
npm install
npm run dev
```

Buka peramban di `http://localhost:3000`:
1. **Screenshot 1 — Halaman Beranda (`/`)**: Hero section ungu futuristik dan 3 anime unggulan.
2. **Screenshot 2 — Halaman Katalog Anime (`/anime`)**: Banner Nested Layout dan filter kategori interaktif (*Aksi*, *Fantasi*, *Komedi*, *Musik*, *Sci-Fi*).
3. **Screenshot 3 — Halaman Detail Dinamis (`/anime/frieren-beyond-journeys-end`)**: Sinopsis, karakter utama, platform streaming, dan tombol interaktif *Simpan ke Watchlist*.
4. **Screenshot 4 — Halaman Jadwal Tayang (`/jadwal`)**: Jadwal mingguan per hari tayang.
5. **Screenshot 5 — Halaman Tentang Web (`/tentang`)**: Rangkuman arsitektur dan identitas mahasiswa.
6. **Screenshot 6 — Halaman 404 Custom (`/anime/tidak-ada`)**: Notifikasi 404 kustom ketika data tidak ditemukan.

