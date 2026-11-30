// app/anime/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarAnime } from '@/data/anime';
import TombolBookmark from '@/components/TombolBookmark';
import AnimeImage from '@/components/AnimeImage';

export function generateStaticParams() {
  return daftarAnime.map((item) => ({ id: item.id }));
}

export default async function DetailAnimePage({ params }) {
  const { id } = await params;
  const anime = daftarAnime.find((item) => item.id === id);

  if (!anime) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/anime"
        className="btn-retro-black"
        style={{ marginBottom: '24px' }}
      >
        &larr; KEMBALI KE MONITOR CRT
      </Link>

      <article style={{
        background: '#C4C4C4',
        border: '4px solid var(--retro-black)',
        boxShadow: '8px 8px 0px var(--retro-black)',
        borderRadius: '16px',
        padding: '28px',
        marginTop: '16px'
      }}>
        {/* Header TV Monitor Style */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '3px solid var(--retro-black)',
          paddingBottom: '12px',
          marginBottom: '24px'
        }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '18px', fontWeight: 'bold' }}>
            [SURVEILLANCE UNIT: {anime.id.toUpperCase()}]
          </div>
          <div style={{
            background: 'var(--retro-red)',
            color: '#FFFFFF',
            fontFamily: 'var(--font-pixel)',
            fontSize: '16px',
            padding: '2px 10px',
            border: '2px solid var(--retro-black)'
          }}>
            STATUS: ACTIVE SIGNAL
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* Layar Utama CRT Tube */}
          <div style={{
            width: '200px',
            flexShrink: 0,
            background: '#000000',
            border: '4px solid #333333',
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 16px rgba(0,0,0,0.8)',
            position: 'relative'
          }}>
            <AnimeImage
              src={anime.gambar}
              alt={anime.judul}
              style={{ width: '100%', height: '260px', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'rgba(0,0,0,0.8)',
              color: '#FBBF24',
              fontFamily: 'var(--font-pixel)',
              fontSize: '15px',
              textAlign: 'center',
              padding: '4px'
            }}>
              ★ COMMUNITY SCORE: {anime.skor}
            </div>
          </div>

          {/* Data Log Spesifikasi */}
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
              <span className="tv-genre-pill">{anime.genre}</span>
              <span style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '15px',
                background: '#FFFFFF',
                border: '2px solid var(--retro-black)',
                padding: '2px 8px',
                fontWeight: 'bold'
              }}>
                {anime.status}
              </span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-retro-heading)',
              fontSize: '32px',
              fontWeight: 900,
              margin: '0 0 6px 0',
              color: 'var(--retro-black)',
              lineHeight: 1.1
            }}>
              {anime.judul}
            </h1>

            <p style={{
              margin: 0,
              fontFamily: 'var(--font-pixel)',
              fontSize: '16px',
              color: '#333333'
            }}>
              ORIGINAL: {anime.judulJepang} &bull; TAHUN: {anime.tahun} &bull; STUDIO: {anime.studio}
            </p>

            <div style={{
              marginTop: '20px',
              background: '#FFFFFF',
              border: '3px solid var(--retro-black)',
              padding: '16px',
              boxShadow: '4px 4px 0px var(--retro-black)'
            }}>
              <div style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '15px',
                fontWeight: 'bold',
                color: 'var(--retro-red)',
                marginBottom: '6px'
              }}>
                // DOSSIER SINOPSIS HOLLOW:
              </div>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#111111' }}>
                {anime.ringkasan}
              </p>
            </div>
          </div>
        </div>

        {/* Karakter & Streaming dalam Format Panel Komik */}
        <div style={{
          marginTop: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px'
        }}>
          <div style={{ background: '#FFFFFF', border: '3px solid var(--retro-black)', padding: '16px' }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '15px', fontWeight: 'bold', marginBottom: '8px' }}>
              👥 TOKOH UTAMA (PROTAGONIST UNIT)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {anime.karakterUtama.map((tokoh, i) => (
                <span key={i} style={{
                  background: 'var(--retro-cream)',
                  border: '1.5px solid var(--retro-black)',
                  padding: '3px 8px',
                  fontSize: '12px',
                  fontWeight: 700
                }}>
                  {tokoh}
                </span>
              ))}
            </div>
          </div>

          <div style={{ background: '#FFFFFF', border: '3px solid var(--retro-black)', padding: '16px' }}>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '15px', fontWeight: 'bold', marginBottom: '8px' }}>
              📺 CHANNEL SIARAN LEGAL
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {anime.platformNonton.map((stream, i) => (
                <span key={i} style={{
                  background: 'var(--retro-red)',
                  color: '#FFFFFF',
                  border: '1.5px solid var(--retro-black)',
                  padding: '3px 8px',
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  {stream}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tombol Interaktif Bookmark Client Component */}
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '3px solid var(--retro-black)' }}>
          <TombolBookmark judulAnime={anime.judul} />
        </div>
      </article>
    </div>
  );
}
