// components/KatalogFilter.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnimeImage from '@/components/AnimeImage';

const daftarGenre = ['Semua', 'Aksi', 'Fantasi', 'Komedi', 'Musik', 'Sci-Fi'];

export default function KatalogFilter({ daftarAnimeAwal }) {
  const [genreAktif, setGenreAktif] = useState('Semua');
  const [pencarian, setPencarian] = useState('');

  const animeTerfilter = daftarAnimeAwal.filter((item) => {
    const cocokGenre = genreAktif === 'Semua' || item.genre === genreAktif;
    const cocokCari =
      item.judul.toLowerCase().includes(pencarian.toLowerCase()) ||
      item.studio.toLowerCase().includes(pencarian.toLowerCase());
    return cocokGenre && cocokCari;
  });

  return (
    <div>
      {/* Tabloid Retro Filter Panel */}
      <div className="retro-filter-panel">
        <div className="retro-filter-row">
          <div className="retro-genre-buttons">
            {daftarGenre.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setGenreAktif(genre)}
                className={`retro-genre-btn ${genreAktif === genre ? 'active' : ''}`}
              >
                {genre}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="SCAN BY TITLE OR STUDIO..."
            value={pencarian}
            onChange={(e) => setPencarian(e.target.value)}
            className="retro-search-input"
          />
        </div>

        <div style={{
          marginTop: '12px',
          paddingTop: '8px',
          borderTop: '2px dashed var(--retro-black)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '14px',
          fontFamily: 'var(--font-pixel)',
          color: '#555555'
        }}>
          <span>
            SURVEILLANCE MATCHES: <strong style={{ color: 'var(--retro-red)' }}>{animeTerfilter.length}</strong> / {daftarAnimeAwal.length} CHANNELS
          </span>
          {pencarian && (
            <button
              onClick={() => setPencarian('')}
              style={{ background: 'none', border: 'none', color: 'var(--retro-red)', cursor: 'pointer', fontFamily: 'var(--font-pixel)', fontSize: '14px', fontWeight: 'bold' }}
            >
              [CLEAR QUERY]
            </button>
          )}
        </div>
      </div>

      {/* Grid Monitor CRT */}
      {animeTerfilter.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: '#C4C4C4',
          border: '4px solid var(--retro-black)',
          borderRadius: '16px'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>📡 NO SIGNAL</div>
          <p style={{ fontFamily: 'var(--font-retro-heading)', fontWeight: 800, margin: '0 0 4px 0', color: 'var(--retro-black)' }}>
            FREKUENSI TIDAK DITEMUKAN
          </p>
          <p style={{ fontSize: '14px', fontFamily: 'var(--font-pixel)', color: '#444444', margin: 0 }}>
            Tidak ada channel anime yang cocok dengan parameter sensor saat ini.
          </p>
        </div>
      ) : (
        <div className="tv-grid">
          {animeTerfilter.map((anime, index) => (
            <div key={anime.id} className="tv-monitor-card">
              {/* TV Bezel Top */}
              <div className="tv-bezel-top">
                <span style={{ fontWeight: 'bold' }}>CH-{String(index + 1).padStart(2, '0')} // {anime.studio}</span>
                <div className="tv-speaker-grill">
                  <div className="tv-grill-line"></div>
                  <div className="tv-grill-line"></div>
                  <div className="tv-grill-line"></div>
                </div>
              </div>

              {/* CRT Tube Frame */}
              <div className="crt-screen-frame">
                <span className="crt-score-badge">★ {anime.skor}</span>
                <AnimeImage
                  src={anime.gambar}
                  alt={anime.judul}
                  className="crt-poster-img"
                />
              </div>

              {/* Info Detail */}
              <div className="tv-card-content">
                <h3 className="tv-card-title">{anime.judul}</h3>
                <div className="tv-card-meta">
                  {anime.judulJepang} &bull; {anime.tahun}
                </div>
                <p className="tv-card-desc">{anime.ringkasan}</p>
              </div>

              {/* Bottom Buttons */}
              <div className="tv-controls-bottom">
                <span className="tv-genre-pill">{anime.genre}</span>
                <Link href={`/anime/${anime.id}`} className="btn-tv-inspect">
                  INSPECT &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
