// app/page.js
import Link from 'next/link';
import { daftarAnime } from '@/data/anime';
import AnimeImage from '@/components/AnimeImage';

export default function HomePage() {
  const animeUnggulan = daftarAnime.slice(0, 3);

  return (
    <div>
      {/* RETRO VINTAGE ANIME HERO POSTER */}
      <section className="retro-hero-cover">
        <div className="retro-hero-top">
          <div className="retro-tag-box">
            <span>[DEC 2026]</span>
            <span>★ SPECIAL EDITION</span>
          </div>
          <span className="retro-issue-no">ANINEXUS CHRONICLE // VOL.003</span>
        </div>

        <h1 className="retro-mega-title">
          ANIME CHRONICLE
        </h1>
        <div className="retro-sub-hollows">
          VINTAGE TABLOID &bull; WEEKLY OBSERVATION REPORT
        </div>

        <p style={{
          marginTop: '16px',
          fontSize: '15px',
          fontWeight: 700,
          color: '#111111',
          maxWidth: '640px',
          lineHeight: 1.5
        }}>
          Arsip kurasi serial animasi terpopuler dengan gaya majalah retro.
          Menyajikan ulasan episode, data penayangan siaran, serta rekomendasi pilihan dari komunitas!
        </p>

        {/* Stats Strip Tabloid */}
        <div className="retro-hero-stats-box">
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '15px', color: '#999999' }}>
              TOTAL WATCHLIST ENTRIES LOGGED
            </div>
            <div className="retro-stat-big">2,669,220</div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '13px', color: '#EFE8DC' }}>
              &mdash; Penonton aktif mencatat ulasan di database AniNexus.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/anime" className="btn-retro-black">
              Buka Monitor CRT &rarr;
            </Link>
            <Link href="/jadwal" className="btn-retro-red">
              Jadwal Siaran
            </Link>
          </div>
        </div>
      </section>

      {/* RETRO CRT MONITORS GRID */}
      <section>
        <div className="retro-section-divider">
          <h2 className="retro-section-title">
            <span>📺</span> SURVEILLANCE MONITORS // SOROTAN MUSIM
          </h2>
          <span className="retro-section-tag">CRT_MATRIX_TOP3</span>
        </div>

        <div className="tv-grid">
          {animeUnggulan.map((anime, index) => (
            <div key={anime.id} className="tv-monitor-card">
              {/* TV Bezel Top */}
              <div className="tv-bezel-top">
                <span style={{ fontWeight: 'bold' }}>CH-0{index + 1} // {anime.studio}</span>
                <div className="tv-speaker-grill">
                  <div className="tv-grill-line"></div>
                  <div className="tv-grill-line"></div>
                  <div className="tv-grill-line"></div>
                </div>
              </div>

              {/* CRT Screen Tube with Scanlines */}
              <div className="crt-screen-frame">
                <span className="crt-score-badge">★ {anime.skor}</span>
                <AnimeImage
                  src={anime.gambar}
                  alt={anime.judul}
                  className="crt-poster-img"
                />
              </div>

              {/* Content Details */}
              <div className="tv-card-content">
                <h3 className="tv-card-title">{anime.judul}</h3>
                <div className="tv-card-meta">
                  {anime.judulJepang} &bull; {anime.tahun}
                </div>
                <p className="tv-card-desc">{anime.ringkasan}</p>
              </div>

              {/* Bottom Controls */}
              <div className="tv-controls-bottom">
                <span className="tv-genre-pill">{anime.genre}</span>
                <Link href={`/anime/${anime.id}`} className="btn-tv-inspect">
                  INSPECT &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
