const dataAwal = [
  {
    id: 1,
    judul: "Frieren: Beyond Journey's End",
    studio: 'Madhouse',
    genre: 'Fantasi',
    episode: 28,
    rating: 9.4,
    ditonton: true,
    poster: '/api/modul3-img/Frieren.jpg',
    catatan:
      'Perjalanan penyihir elf berumur ribuan tahun setelah mengalahkan raja iblis untuk memahami makna kemanusiaan dan waktu.',
  },
  {
    id: 2,
    judul: 'Jujutsu Kaisen: Shibuya Incident',
    studio: 'MAPPA',
    genre: 'Aksi',
    episode: 23,
    rating: 8.8,
    ditonton: true,
    poster: '/api/modul3-img/jujutsu.jpg',
    catatan:
      'Tragedi malam Halloween di distrik Shibuya yang menjadi perang besar penyihir jujutsu melawan kutukan tingkat khusus.',
  },
  {
    id: 3,
    judul: 'Demon Slayer: Hashira Training Arc',
    studio: 'ufotable',
    genre: 'Aksi',
    episode: 8,
    rating: 8.5,
    ditonton: true,
    poster: '/api/modul3-img/kimetsu.jpg',
    catatan:
      'Tanjiro dan rekan-rekannya menjalani pelatihan keras di bawah bimbingan langsung para Hashira terkuat.',
  },
  {
    id: 4,
    judul: 'SPY x FAMILY',
    studio: 'Wit Studio & CloverWorks',
    genre: 'Komedi',
    episode: 25,
    rating: 8.6,
    ditonton: false,
    poster: '/api/modul3-img/spyxfamily.jpg',
    catatan:
      'Mata-mata profesional membentuk keluarga palsu demi misi perdamaian dunia tanpa mengetahui rahasia istri dan anaknya.',
  },
  {
    id: 5,
    judul: 'Bocchi the Rock!',
    studio: 'CloverWorks',
    genre: 'Musik',
    episode: 12,
    rating: 8.8,
    ditonton: false,
    poster: '/api/modul3-img/bocchi.jpg',
    catatan:
      'Hitori Gotoh, gadis introver yang bermimpi membentuk band dan perlahan menaklukkan panggung bersama Kessoku Band.',
  },
  {
    id: 6,
    judul: 'Steins;Gate',
    studio: 'White Fox',
    genre: 'Sci-Fi',
    episode: 24,
    rating: 9.1,
    ditonton: false,
    poster: '/api/modul3-img/steinsgate.jpg',
    catatan:
      'Ilmuwan eksentrik yang tanpa sengaja menciptakan alat pengirim pesan ke masa lalu dan memicu konspirasi lintas garis dunia.',
  },
];

if (!globalThis.daftarAnimeStore || globalThis.animeStoreVersion !== 3) {
  globalThis.daftarAnimeStore = [...dataAwal];
  globalThis.animeStoreVersion = 3;
}

export function getSemuaAnime() {
  return globalThis.daftarAnimeStore;
}

export function setSemuaAnime(daftarBaru) {
  globalThis.daftarAnimeStore = daftarBaru;
}
