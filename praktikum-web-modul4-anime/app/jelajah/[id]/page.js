import Link from 'next/link';
import { notFound } from 'next/navigation';
import AnimePoster from '../../components/AnimePoster';
import { ambilDetailAnimePublik } from '@/lib/publicAnimeApi';

export default async function DetailAnimePublikPage({ params }) {
  const { id } = await params; // Wajib await params di Next.js 16

  const anime = await ambilDetailAnimePublik(id);

  if (!anime) {
    notFound();
  }

  return (
    <div style={{ marginTop: '28px' }}>
      <div style={{ marginBottom: '18px' }}>
        <Link href="/jelajah" className="btn-pop btn-pop-yellow">
          &larr; Kembali ke Top Anime Publik
        </Link>
      </div>

      <article className="retro-window">
        <div className="retro-window-bar">
          <span>≡ ANIME DOSSIER // MAL_ID #{anime.mal_id}</span>
          <div className="window-dots">
            <span className="window-btn-sq">-</span>
            <span className="window-btn-sq">□</span>
            <span className="window-btn-sq">×</span>
          </div>
        </div>

        <div className="retro-window-body">
          <div className="flex flex-wrap gap-6 items-start">
            {/* Polaroid Poster */}
            <div className="polaroid-frame" style={{ margin: 0, width: '210px', flexShrink: 0 }}>
              <span className="sticker-score">★ {anime.score || 'N/A'}</span>
              <AnimePoster
                src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
                alt={anime.title}
                style={{ width: '100%', height: '270px', objectFit: 'cover', borderRadius: '4px', border: '2px solid #141414' }}
              />
            </div>

            {/* Info Utama */}
            <div style={{ flex: 1, minWidth: '250px' }}>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="kpi-sticker lime" style={{ padding: '3px 10px', fontSize: '12px', fontWeight: 800 }}>
                  RANK #{anime.rank || '-'}
                </span>
                <span className="kpi-sticker yellow" style={{ padding: '3px 10px', fontSize: '12px', fontWeight: 800 }}>
                  {anime.episodes ? `${anime.episodes} EPISODE` : 'ONGOING'}
                </span>
                <span className="kpi-sticker" style={{ padding: '3px 10px', fontSize: '12px', fontWeight: 800 }}>
                  {anime.status || 'Finished Airing'}
                </span>
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', margin: '0 0 6px 0', lineHeight: 1.15 }}>
                {anime.title}
              </h1>
              <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '17px', color: 'var(--pop-pink)', margin: '0 0 14px 0' }}>
                {anime.title_japanese || anime.title} &bull; {anime.aired?.string || '-'}
              </p>

              {/* Genre Chips */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(anime.genres || []).map((g) => (
                  <span
                    key={g.mal_id}
                    style={{
                      background: '#141414',
                      color: '#FFFFFF',
                      padding: '3px 10px',
                      borderRadius: '9999px',
                      fontSize: '11px',
                      fontWeight: 700,
                    }}
                  >
                    #{g.name}
                  </span>
                ))}
              </div>

              {/* Dark Caption Synopsis */}
              <div className="dark-caption-box" style={{ margin: 0 }}>
                <div className="caption-meta">// SINOPSIS RESMI (API PUBLIK)</div>
                <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.65, color: '#E4E4E7' }}>
                  {anime.synopsis || 'Tidak ada sinopsis tersedia.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
