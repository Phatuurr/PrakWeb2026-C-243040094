// app/jadwal/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Jadwal Siaran CRT — AniNexus',
  description: 'Kalender jadwal penayangan episode anime mingguan.',
};

const jadwalHarian = [
  {
    hari: 'Senin',
    anime: [
      { judul: 'Sousou no Frieren (Special)', jam: '22:00 JST', tipe: 'TV Series' },
      { judul: 'Tower of God Season 2', jam: '23:30 JST', tipe: 'Simulcast' },
    ],
  },
  {
    hari: 'Rabu',
    anime: [
      { judul: 'Re:Zero Season 3', jam: '21:30 JST', tipe: 'Simulcast' },
      { judul: 'Oshi no Ko Season 2', jam: '23:00 JST', tipe: 'TV Series' },
    ],
  },
  {
    hari: 'Jumat',
    anime: [
      { judul: 'Jujutsu Kaisen Shibuya (Rerun)', jam: '20:00 JST', tipe: 'Special' },
      { judul: 'DanMachi Season 5', jam: '22:00 JST', tipe: 'Simulcast' },
    ],
  },
  {
    hari: 'Sabtu / Minggu',
    anime: [
      { judul: 'Bleach: Thousand-Year Blood War', jam: '23:00 JST', tipe: 'Weekly Prime' },
      { judul: 'Blue Lock Season 2', jam: '23:30 JST', tipe: 'Simulcast' },
    ],
  },
];

export default function JadwalPage() {
  return (
    <div>
      <div className="retro-section-divider" style={{ marginTop: 0 }}>
        <h1 className="retro-section-title">
          <span>📅</span> HOLLOW BROADCAST // JADWAL SIMULCAST
        </h1>
        <span className="retro-section-tag">JST_TIMEZONE_FEED</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        {jadwalHarian.map((item) => (
          <div
            key={item.hari}
            style={{
              background: '#C4C4C4',
              border: '3px solid var(--retro-black)',
              boxShadow: '6px 6px 0px var(--retro-black)',
              borderRadius: '12px',
              padding: '16px'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid var(--retro-black)',
              paddingBottom: '8px'
            }}>
              <h2 style={{
                fontSize: '16px',
                fontWeight: 800,
                margin: 0,
                color: 'var(--retro-black)',
                fontFamily: 'var(--font-retro-heading)'
              }}>
                BULLETIN: {item.hari.toUpperCase()}
              </h2>
              <span style={{
                fontSize: '13px',
                background: 'var(--retro-red)',
                color: '#FFFFFF',
                padding: '2px 8px',
                fontFamily: 'var(--font-pixel)',
                fontWeight: 'bold'
              }}>
                BROADCAST
              </span>
            </div>

            <ul style={{ listStyle: 'none', margin: '14px 0 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {item.anime.map((ani, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#FFFFFF',
                    border: '2px solid var(--retro-black)',
                    padding: '8px 12px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--retro-black)' }}>{ani.judul}</div>
                    <div style={{ fontSize: '12px', color: '#666666', fontFamily: 'var(--font-pixel)' }}>{ani.tipe}</div>
                  </div>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: 'var(--retro-red)',
                    fontFamily: 'var(--font-pixel)',
                    background: 'var(--retro-cream)',
                    border: '1.5px solid var(--retro-black)',
                    padding: '2px 8px'
                  }}>
                    {ani.jam}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{
        background: 'var(--retro-red)',
        color: '#FFFFFF',
        border: '3px solid var(--retro-black)',
        boxShadow: '6px 6px 0px var(--retro-black)',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', fontFamily: 'var(--font-retro-heading)', fontWeight: 900 }}>
            INGIN MENINJAU SELURUH ARSIP SERIAL?
          </h3>
          <p style={{ margin: 0, fontSize: '14px', fontFamily: 'var(--font-pixel)', color: 'var(--retro-cream)' }}>
            Database lengkap sinopsis dan monitor surveillance tersedia di katalog.
          </p>
        </div>
        <Link href="/anime" className="btn-retro-black">
          Buka Katalog CRT &rarr;
        </Link>
      </div>
    </div>
  );
}
