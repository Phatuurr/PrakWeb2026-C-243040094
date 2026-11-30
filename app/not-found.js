// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '60px 24px',
      background: '#C4C4C4',
      border: '4px solid var(--retro-black)',
      boxShadow: '10px 10px 0px var(--retro-black)',
      borderRadius: '16px',
      maxWidth: '640px',
      margin: '40px auto'
    }}>
      <div style={{ fontSize: '48px', marginBottom: '8px' }}>📡⚡</div>
      <div style={{
        fontSize: '64px',
        fontWeight: 900,
        fontFamily: 'var(--font-retro-title)',
        color: 'var(--retro-red)',
        textShadow: '3px 3px 0px var(--retro-black)',
        margin: '0 0 10px 0',
        letterSpacing: '2px'
      }}>
        404 NO SIGNAL
      </div>
      <h1 style={{
        fontSize: '20px',
        fontWeight: 900,
        fontFamily: 'var(--font-retro-heading)',
        margin: '0 0 10px 0',
        color: 'var(--retro-black)'
      }}>
        HOLLOW OBSERVATION TARGET NOT FOUND
      </h1>
      <p style={{
        fontSize: '15px',
        fontFamily: 'var(--font-pixel)',
        color: '#333333',
        margin: '0 auto 28px auto',
        maxWidth: '480px',
        lineHeight: 1.5
      }}>
        Sinyal frekuensi terputus! Rute atau ID anime yang kamu akses berada di luar jangkauan radar Fairy.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <Link href="/anime" className="btn-retro-red">
          KEMBALI KE MONITOR CRT
        </Link>
        <Link href="/" className="btn-retro-black">
          KE BERANDA UTAMA
        </Link>
      </div>
    </div>
  );
}
