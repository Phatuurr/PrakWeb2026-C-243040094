# LAPORAN TUGAS TERSTRUKTUR — MODUL 4
## DATA FETCHING & ROUTE HANDLERS (API) — KATALOG ANIME RETRO (**ANINEXUS**)

- **Nama Aplikasi:** AniNexus — Katalog & Watchlist Anime Retro
- **Teknologi:** Next.js 16 (App Router), React 19, Tailwind CSS, Jikan Public API v4
- **Folder Proyek:** `praktikum-web-modul4-anime/`

---

## 1. Arsitektur Folder Proyek

```text
praktikum-web-modul4-anime/
├── lib/
│   └── animeStore.js                 # Penyimpanan data anime di memori server (globalThis)
├── public/
│   └── posters/                      # Aset poster retro SVG default
└── app/
    ├── layout.js                     # Root Layout + Navbar pill retro
    ├── page.js                       # Halaman Utama (merender Client Component CRUD)
    ├── not-found.js                  # Halaman 404 Custom
    ├── globals.css                   # Styling tema Retro Pop-Comic (Cream, Pink, Ungu)
    ├── components/
    │   ├── Navbar.js                 # Navigasi atas aktif ('use client')
    │   ├── AnimePoster.js            # Komponen poster dengan auto-fallback ('use client')
    │   └── KatalogAnimeClient.js     # UI Interaktif terhubung ke /api/anime ('use client')
    ├── jelajah/
    │   ├── page.js                   # Server Component fetch API Publik (Jikan API v4)
    │   ├── loading.js                # Loading UI otomatis saat fetch berjalan
    │   ├── error.js                  # Error Boundary ('use client') dengan reset()
    │   └── [id]/
    │       └── page.js               # Detail Anime API Publik (await params + notFound())
    └── api/
        └── anime/
            ├── route.js              # GET (daftar + cari/genre) & POST (tambah + validasi)
            └── [id]/
                └── route.js          # GET (detail), PATCH (ubah status/rating), & DELETE
```

---

## 2. Pemenuhan Kriteria Rubrik Modul 4

1. **Konsumsi API Publik Gratis (Server Component)**:
   - Halaman [`app/jelajah/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul4-anime/app/jelajah/page.js) menggunakan `async/await fetch('https://api.jikan.moe/v4/top/anime?limit=6', { cache: 'no-store' })` langsung di Server Component.
   - Dilengkapi [`app/jelajah/loading.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul4-anime/app/jelajah/loading.js) untuk tampilan skeleton saat menunggu respon API dan [`app/jelajah/error.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul4-anime/app/jelajah/error.js) (`'use client'`) untuk menangani error jaringan lengkap dengan tombol `reset()`.
   - Halaman detail dinamis [`app/jelajah/[id]/page.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul4-anime/app/jelajah/[id]/page.js) membaca `const { id } = await params;` dan memanggil `notFound()` jika ID tidak tersedia.

2. **Route Handlers CRUD Lengkap (`/api/anime` & `/api/anime/[id]`)**:
   - Seluruh metode (`GET`, `POST`, `PATCH`, `DELETE`) berjalan di sisi server menggunakan `NextResponse.json()` dan `await params` (standar Next.js 16).
   - Validasi input (`400 Bad Request`) dan pengecekan ID tidak ditemukan (`404 Not Found`) diterapkan konsisten.

3. **Integrasi Antarmuka Client Component**:
   - [`app/components/KatalogAnimeClient.js`](file:///c:/Kuliah/Praktikum%20Web/PraktikumWeb/praktikum-web-modul4-anime/app/components/KatalogAnimeClient.js) memanggil endpoint `/api/anime` dan `/api/anime/[id]` melalui `fetch()` dari browser tanpa reload halaman.

---

## 3. Skenario Pengujian Postman (Wajib Screenshot untuk Laporan)

Jalankan server terlebih dahulu (`npm run dev` pada port `3000`), lalu buat Collection di Postman bernama **`AniNexus Anime API - Modul 4`** dan uji skenario berikut secara berurutan:

| No | Skenario Uji | Metode & Endpoint | Body (raw JSON) / Params | Status & Hasil Diharapkan |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Ambil semua anime** | `GET http://localhost:3000/api/anime` | *Kosong (none)* | **`200 OK`**, tampil 6 data anime awal dalam JSON. |
| 2 | **Cari & filter genre** | `GET http://localhost:3000/api/anime?cari=frieren&genre=Fantasi` | Params: `cari=frieren`, `genre=Fantasi` | **`200 OK`**, tampil 1 anime (*Frieren: Beyond Journey's End*). |
| 3 | **Tambah anime baru** | `POST http://localhost:3000/api/anime` | `{"judul":"Dandadan","studio":"Science SARU","genre":"Aksi","episode":12,"rating":8.7}` | **`201 Created`**, data baru tersimpan dengan `"id": 5`. |
| 4 | **Validasi input salah/kosong** | `POST http://localhost:3000/api/anime` | `{"judul":"","studio":"","episode":0,"rating":15}` | **`400 Bad Request`**, ditolak dengan pesan validasi JSON. |
| 5 | **Detail satu anime** | `GET http://localhost:3000/api/anime/1` | *Kosong (none)* | **`200 OK`**, tampil detail anime ID `1`. |
| 6 | **Ubah status & rating** | `PATCH http://localhost:3000/api/anime/3` | `{"ditonton":true,"rating":9.2}` | **`200 OK`**, field `ditonton` jadi `true` dan `rating` jadi `9.2`. |
| 7 | **Hapus anime** | `DELETE http://localhost:3000/api/anime/4` | *Kosong (none)* | **`200 OK`**, pesan `"Anime dengan ID 4 berhasil dihapus."` |
| 8 | **Cek ID fiktif (Error 404)** | `GET` / `PATCH` / `DELETE` ke `http://localhost:3000/api/anime/999` | *Kosong (none)* | **`404 Not Found`**, pesan `"Anime dengan ID 999 tidak ditemukan."` |

---

## 4. Daftar Screenshot yang Harus Dilampirkan

1. **Tampilan Web Utama (`/`)**: Kartu anime bergaya Retro OS Window, banner pink, KPI stickers, form tambah, dan filter genre.
2. **Tampilan Hasil CRUD di Web**: Setelah menambah anime baru, mengubah status `DITONTON`/`WATCHLIST`, edit rating, dan hapus item.
3. **Tampilan API Publik (`/jelajah` & `/jelajah/[id]`)**: Daftar Top Anime dari Jikan API v4 dan halaman detailnya.
4. **Tampilan `loading.js` & `error.js`**: Saat fetch berlangsung dan saat simulasi URL fetch error.
5. **Screenshot Postman**: Minimal mencakup skenario sukses (`200 OK`, `201 Created`) dan skenario galat (`400 Bad Request`, `404 Not Found`).
