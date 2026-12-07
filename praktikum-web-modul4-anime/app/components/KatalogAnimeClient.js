'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AnimePoster from './AnimePoster';

const GENRE_LIST = ['Semua', 'Aksi', 'Fantasi', 'Komedi', 'Musik', 'Sci-Fi'];

export default function KatalogAnimeClient() {
  const [daftarAnime, setDaftarAnime] = useState([]);
  const [cari, setCari] = useState('');
  const [filterGenre, setFilterGenre] = useState('Semua');

  // State formulir tambah anime (POST /api/anime)
  const [judul, setJudul] = useState('');
  const [studio, setStudio] = useState('');
  const [genre, setGenre] = useState('Aksi');
  const [episode, setEpisode] = useState('');
  const [rating, setRating] = useState('');
  const [poster, setPoster] = useState('');

  // State edit rating inline (PATCH /api/anime/[id])
  const [editId, setEditId] = useState(null);
  const [ratingBaru, setRatingBaru] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatAnime(kata = cari, gen = filterGenre) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (gen !== 'Semua') params.set('genre', gen);

      const res = await fetch(`/api/anime?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat katalog anime dari server.');
      const json = await res.json();
      setDaftarAnime(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/anime');
        if (!res.ok) throw new Error('Gagal memuat katalog anime dari server.');
        const json = await res.json();
        setDaftarAnime(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    setPesanSukses('');

    const res = await fetch('/api/anime', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        judul,
        studio,
        genre,
        episode: Number(episode),
        rating: Number(rating),
        poster: poster.trim() || '/posters/default.svg',
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan anime baru.');
      return;
    }

    setJudul('');
    setStudio('');
    setEpisode('');
    setRating('');
    setPoster('');
    setPesanSukses(`Berhasil menambahkan "${json.data.judul}" (ID: ${json.data.id})`);
    muatAnime(cari, filterGenre);
  }

  async function handleToggleStatus(anime) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/anime/${anime.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ditonton: !anime.ditonton }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui status anime.');
      return;
    }
    setPesanSukses(`Status "${anime.judul}" diperbarui via PATCH.`);
    muatAnime(cari, filterGenre);
  }

  async function handleSimpanRating(id) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/anime/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: Number(ratingBaru) }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui rating.');
      return;
    }

    setEditId(null);
    setRatingBaru('');
    setPesanSukses(`Rating diperbarui menjadi ★ ${json.data.rating}`);
    muatAnime(cari, filterGenre);
  }

  async function handleHapus(anime) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/anime/${anime.id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menghapus anime.');
      return;
    }
    setPesanSukses(`"${anime.judul}" berhasil dihapus via DELETE.`);
    muatAnime(cari, filterGenre);
  }

  const totalDitonton = daftarAnime.filter((a) => a.ditonton).length;

  return (
    <div>
      {/* HERO HOT-PINK RETRO BANNER + KPI STICKERS */}
      <section className="hero-banner-wrapper">
        <div className="hero-top-pill">
          <span>★</span>
          <span>KOLEKSI ANIME PILIHAN // ROUTE HANDLERS CRUD</span>
        </div>

        <div className="hero-pink-box">
          <div className="hero-pink-inner">
            <div>
              <h1 className="hero-slanted-title">KATALOG ANIME</h1>
              <p className="hero-sub-desc">
                Kelola daftar tontonan anime favoritmu secara dinamis lewat Route Handler{' '}
                <code style={{ background: '#141414', color: '#FFD23F', padding: '1px 6px', borderRadius: '4px' }}>
                  /api/anime
                </code>{' '}
                (GET, POST, PATCH, DELETE).
              </p>
            </div>

            {/* KPI Sticker Cards */}
            <div className="kpi-strip">
              <div className="kpi-sticker">
                <div className="kpi-number">{daftarAnime.length}</div>
                <div className="kpi-label">TOTAL</div>
              </div>
              <div className="kpi-sticker lime">
                <div className="kpi-number">{totalDitonton}</div>
                <div className="kpi-label">DITONTON</div>
              </div>
              <div className="kpi-sticker yellow">
                <div className="kpi-number">{daftarAnime.length - totalDitonton}</div>
                <div className="kpi-label">WATCHLIST</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM TAMBAH ANIME (RETRO OS WINDOW) */}
      <form onSubmit={handleTambah} className="retro-window">
        <div className="retro-window-bar">
          <span>≡ TAMBAH ANIME BARU (POST /API/ANIME)</span>
          <div className="window-dots">
            <span className="window-btn-sq">-</span>
            <span className="window-btn-sq">□</span>
          </div>
        </div>

        <div className="retro-window-body">
          <div className="grid gap-3 md:grid-cols-6">
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Judul anime (mis. Dandadan)"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="retro-input"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Studio (mis. Science SARU)"
                value={studio}
                onChange={(e) => setStudio(e.target.value)}
                className="retro-input"
              />
            </div>

            <div>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="retro-input"
              >
                <option value="Aksi">Aksi</option>
                <option value="Fantasi">Fantasi</option>
                <option value="Komedi">Komedi</option>
                <option value="Musik">Musik</option>
                <option value="Sci-Fi">Sci-Fi</option>
              </select>
            </div>

            <div>
              <input
                type="number"
                placeholder="Episode"
                min="1"
                value={episode}
                onChange={(e) => setEpisode(e.target.value)}
                className="retro-input"
              />
            </div>

            <div>
              <input
                type="number"
                placeholder="Rating (1-10)"
                step="0.1"
                min="1"
                max="10"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="retro-input"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="URL / path poster opsional (kosongkan untuk poster retro default)"
              value={poster}
              onChange={(e) => setPoster(e.target.value)}
              className="retro-input flex-1 min-w-[240px]"
            />
            <button type="submit" className="btn-pop btn-pop-pink">
              + Simpan ke Katalog
            </button>
          </div>
        </div>
      </form>

      {/* PANEL FILTER & PENCARIAN */}
      <div className="retro-window">
        <div className="retro-window-bar dark">
          <span>🔍 FILTER GENRE &amp; PENCARIAN (GET /API/ANIME)</span>
          <Link href="/jelajah" style={{ color: '#FFD23F', fontSize: '11px', textDecoration: 'underline' }}>
            Buka API Publik (Jikan) &rarr;
          </Link>
        </div>

        <div className="retro-window-body flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 min-w-[240px] gap-2">
            <input
              type="text"
              placeholder="Cari judul anime atau studio..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              className="retro-input flex-1"
            />
            <button
              type="button"
              onClick={() => muatAnime(cari, filterGenre)}
              className="btn-pop btn-pop-purple"
            >
              Cari
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {GENRE_LIST.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setFilterGenre(g);
                  muatAnime(cari, g);
                }}
                className={`filter-tab-btn ${filterGenre === g ? 'active' : ''}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* NOTIFIKASI ERROR / SUKSES */}
      {pesanError && (
        <div
          style={{
            background: '#FFE4E6',
            border: '3px solid #141414',
            boxShadow: '4px 4px 0px #141414',
            borderRadius: '10px',
            padding: '12px 16px',
            marginBottom: '20px',
            color: '#9F1239',
            fontWeight: 700,
            fontSize: '13px',
          }}
        >
          ⚠ ERROR: {pesanError}
        </div>
      )}

      {pesanSukses && (
        <div
          style={{
            background: '#B8F227',
            border: '3px solid #141414',
            boxShadow: '4px 4px 0px #141414',
            borderRadius: '10px',
            padding: '12px 16px',
            marginBottom: '20px',
            color: '#141414',
            fontWeight: 800,
            fontSize: '13px',
          }}
        >
          ✓ {pesanSukses}
        </div>
      )}

      {/* DAFTAR KARTU ANIME RETRO OS WINDOW */}
      {loading ? (
        <div className="retro-window" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '22px', margin: 0 }}>
            ⏳ MENGAMBIL DATA DARI /API/ANIME...
          </p>
        </div>
      ) : daftarAnime.length === 0 ? (
        <div className="retro-window" style={{ padding: '48px 20px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '18px', margin: '0 0 6px 0' }}>
            TIDAK ADA ANIME DITEMUKAN
          </p>
          <p style={{ fontSize: '13px', color: '#52525B', margin: 0 }}>
            Coba ubah filter genre atau tambahkan anime baru lewat formulir di atas.
          </p>
        </div>
      ) : (
        <div className="anime-retro-grid">
          {daftarAnime.map((anime, index) => {
            const isEven = index % 2 === 0;
            return (
              <article key={anime.id} className="anime-window-card">
                <div>
                  {/* Window Header Bar */}
                  <div className={`retro-window-bar ${isEven ? '' : 'pink'}`}>
                    <span>
                      ≡ ID #{String(anime.id).padStart(2, '0')} // {anime.studio}
                    </span>
                    <div className="window-dots">
                      <span className="window-btn-sq">-</span>
                      <span className="window-btn-sq">×</span>
                    </div>
                  </div>

                  {/* Polaroid Poster + Stickers */}
                  <div className="polaroid-frame">
                    <span className="sticker-score">★ {anime.rating}</span>
                    <span className={`sticker-status ${anime.ditonton ? 'watched' : 'watchlist'}`}>
                      {anime.ditonton ? '✓ DITONTON' : '• WATCHLIST'}
                    </span>
                    <AnimePoster src={anime.poster} alt={anime.judul} />
                  </div>

                  {/* Dark Caption Box */}
                  <div className="dark-caption-box">
                    <h3 className="caption-title">{anime.judul}</h3>
                    <div className="caption-meta">
                      {anime.genre.toUpperCase()} &bull; {anime.episode} EPISODE
                    </div>
                    <p className="caption-desc">{anime.catatan}</p>
                  </div>
                </div>

                {/* Tombol Aksi PATCH & DELETE */}
                <div className="card-action-footer">
                  {editId === anime.id ? (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        placeholder="Rating 1-10"
                        value={ratingBaru}
                        onChange={(e) => setRatingBaru(e.target.value)}
                        className="retro-input"
                        style={{ padding: '6px 10px' }}
                      />
                      <button
                        type="button"
                        onClick={() => handleSimpanRating(anime.id)}
                        className="btn-pop btn-pop-lime"
                        style={{ padding: '6px 12px' }}
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditId(null);
                          setRatingBaru('');
                        }}
                        className="btn-pop btn-pop-white"
                        style={{ padding: '6px 10px' }}
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(anime)}
                        className={`btn-pop flex-1 ${anime.ditonton ? 'btn-pop-yellow' : 'btn-pop-lime'}`}
                        style={{ padding: '7px 10px', fontSize: '11px' }}
                      >
                        {anime.ditonton ? 'Ke Watchlist (PATCH)' : 'Tandai Selesai (PATCH)'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditId(anime.id);
                          setRatingBaru(String(anime.rating));
                        }}
                        className="btn-pop btn-pop-white"
                        style={{ padding: '7px 10px', fontSize: '11px' }}
                      >
                        Edit ★
                      </button>

                      <button
                        type="button"
                        onClick={() => handleHapus(anime)}
                        className="btn-pop btn-pop-danger"
                        style={{ padding: '7px 10px', fontSize: '11px' }}
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
