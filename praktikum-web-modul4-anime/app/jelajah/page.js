import Link from 'next/link';
import AnimePoster from '../components/AnimePoster';
import { ambilTopAnimePublik } from '@/lib/publicAnimeApi';

export const metadata = {
  title: 'Jelajah Top Anime (API Publik) — AniNexus',
  description: 'Data diambil langsung di Server Component dari API publik gratis (Jikan / AniList).',
};

export default async function HalamanJelajahAnime() {
  // Mengambil data dari API publik gratis di Server Component (IPv4-first + auto fallback)
  const hasil = await ambilTopAnimePublik();
  const daftarTopAnime = hasil.data || [];

  return (
    <div>
      {/* Hero Banner API Publik */}
      <section className="hero-banner-wrapper">
        <div className="hero-top-pill">
          <span>🌐</span>
          <span>SERVER COMPONENT FETCH // {hasil.sumber.toUpperCase()}</span>
        </div>

        <div className="hero-pink-box" style={{ background: 'var(--retro-purple)' }}>
          <div className="hero-pink-inner">
            <div>
              <h1 className="hero-slanted-title">TOP ANIME PUBLIK</h1>
              <p className="hero-sub-desc">
                Halaman ini adalah Server Component (<code>async/await</code>) yang mengambil data real-time
                dari{' '}
                <code style={{ background: '#141414', color: '#B8F227', padding: '1px 6px', borderRadius: '4px' }}>
                  {hasil.endpoint}
                </code>{' '}
                lengkap dengan <code>loading.js</code> dan <code>error.js</code>.
              </p>
            </div>

            <Link href="/" className="btn-pop btn-pop-yellow">
              &larr; Kembali ke Katalog CRUD
            </Link>
          </div>
        </div>
      </section>

      {/* Grid Top Anime dari API Publik */}
      <div className="anime-retro-grid">
        {daftarTopAnime.map((anime, index) => (
          <article key={anime.mal_id} className="anime-window-card">
            <div>
              <div className={`retro-window-bar ${index % 2 === 0 ? 'dark' : 'pink'}`}>
                <span>≡ RANK #{anime.rank || index + 1} // {anime.type || 'TV'}</span>
                <div className="window-dots">
                  <span className="window-btn-sq">-</span>
                  <span className="window-btn-sq">□</span>
                </div>
              </div>

              <div className="polaroid-frame">
                <span className="sticker-score">★ {anime.score || 'N/A'}</span>
                <span className="sticker-status watched">
                  {anime.episodes ? `${anime.episodes} EPS` : 'ONGOING'}
                </span>
                <AnimePoster
                  src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                  alt={anime.title}
                />
              </div>

              <div className="dark-caption-box">
                <h2 className="caption-title">{anime.title}</h2>
                <div className="caption-meta">
                  {anime.studios?.[0]?.name || 'Studio Jepang'} &bull; {anime.year || 'N/A'}
                </div>
                <p className="caption-desc">
                  {anime.synopsis || 'Sinopsis tersedia pada halaman detail.'}
                </p>
              </div>
            </div>

            <div className="card-action-footer">
              <Link
                href={`/jelajah/${anime.mal_id}`}
                className="btn-pop btn-pop-pink"
                style={{ width: '100%' }}
              >
                Lihat Detail Anime &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
