// app/tentang/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Dokumen Fairy — AniNexus',
  description: 'Informasi pengembang dan teknologi yang digunakan dalam AniNexus.',
};

export default function TentangPage() {
  return (
    <div>
      <div className="retro-section-divider" style={{ marginTop: 0 }}>
        <h1 className="retro-section-title">
          <span>📜</span> DOSSIER FAIRY // ARSIP PENGEMBANG
        </h1>
        <span className="retro-section-tag">PROJECT_SPEC_MODUL3</span>
      </div>

      <p style={{
        margin: '0 0 24px 0',
        fontSize: '15px',
        color: '#111111',
        fontWeight: 600,
        lineHeight: 1.6
      }}>
        AniNexus adalah stasiun arsip observasi serial animasi bertema <strong>Retro Graphic Novel / Zenless CRT Tabloid</strong>.
        Aplikasi ini memadukan estetika poster tabloid klasik New Eridu dengan arsitektur modern <strong>Next.js 16 App Router</strong>.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        {/* Fitur Teknis Tabloid */}
        <div style={{
          background: '#FFFFFF',
          border: '3px solid var(--retro-black)',
          boxShadow: '6px 6px 0px var(--retro-black)',
          padding: '20px'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: 900,
            margin: '0 0 14px 0',
            color: 'var(--retro-black)',
            borderBottom: '2px solid var(--retro-black)',
            paddingBottom: '8px'
          }}>
            ⚙️ SPESIFIKASI TEKNOLOGI
          </h2>
          <ul style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            fontSize: '13px',
            color: '#111111'
          }}>
            <li style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--retro-red)', fontWeight: 'bold' }}>[OK]</span>
              <span><strong>Root Layout &amp; Active Link:</strong> Ditenagai hook usePathname() pada Navbar.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--retro-red)', fontWeight: 'bold' }}>[OK]</span>
              <span><strong>Nested Layout:</strong> Banner navigasi koran retro pada rute /anime dan /anime/[id].</span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--retro-red)', fontWeight: 'bold' }}>[OK]</span>
              <span><strong>Dynamic Route:</strong> Menggunakan [id]/page.js dengan pembacaan asinkron (await params).</span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--retro-red)', fontWeight: 'bold' }}>[OK]</span>
              <span><strong>Client Interactivity:</strong> Filter genre &amp; pencarian instan via useState.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: 'var(--retro-red)', fontWeight: 'bold' }}>[OK]</span>
              <span><strong>Custom 404:</strong> Penanganan halaman not-found.js dengan tema No Signal.</span>
            </li>
          </ul>
        </div>

        {/* Profil Praktikan */}
        <div style={{
          background: '#FFFFFF',
          border: '3px solid var(--retro-black)',
          boxShadow: '6px 6px 0px var(--retro-black)',
          padding: '20px'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: 900,
            margin: '0 0 14px 0',
            color: 'var(--retro-black)',
            borderBottom: '2px solid var(--retro-black)',
            paddingBottom: '8px'
          }}>
            👤 DOSSIER PRAKTIKAN
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ background: 'var(--retro-cream)', border: '2px solid var(--retro-black)', padding: '10px' }}>
              <div style={{ fontSize: '12px', color: '#666666', fontFamily: 'var(--font-pixel)' }}>MATA KULIAH</div>
              <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--retro-black)' }}>Praktikum Pemrograman Web</div>
              <div style={{ fontSize: '13px', color: 'var(--retro-red)', fontFamily: 'var(--font-pixel)', fontWeight: 'bold' }}>Modul 3: Next.js &amp; App Router</div>
            </div>

            <div style={{ background: 'var(--retro-cream)', border: '2px solid var(--retro-black)', padding: '10px' }}>
              <div style={{ fontSize: '12px', color: '#666666', fontFamily: 'var(--font-pixel)' }}>INSTITUSI</div>
              <div style={{ fontSize: '15px', fontWeight: 800, color: 'var(--retro-black)' }}>Teknik Informatika &mdash; Universitas Pasundan</div>
              <div style={{ fontSize: '13px', color: '#444444', fontFamily: 'var(--font-pixel)' }}>Dosen: R. Sandhika Galih Amalga, ST., MT.</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link href="/anime" className="btn-retro-red">
          Lihat Katalog CRT
        </Link>
        <Link href="/anime/tidak-ada" className="btn-retro-black">
          Uji Halaman 404 (No Signal)
        </Link>
      </div>
    </div>
  );
}
