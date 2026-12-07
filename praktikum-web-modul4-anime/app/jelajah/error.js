'use client';

import Link from 'next/link';

export default function ErrorJelajah({ error, reset }) {
  return (
    <div style={{ marginTop: '40px', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
      <div className="retro-window">
        <div className="retro-window-bar pink">
          <span>⚠ SYSTEM ERROR // FETCH API GAGAL</span>
          <div className="window-dots">
            <span className="window-btn-sq">!</span>
          </div>
        </div>

        <div className="retro-window-body" style={{ textAlign: 'center', padding: '32px 24px' }}>
          <div style={{ fontSize: '42px', marginBottom: '8px' }}>📡</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: '0 0 8px 0' }}>
            GAGAL MEMUAT DATA ANIME
          </h2>
          <p
            style={{
              background: '#FFE4E6',
              border: '2px solid #141414',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: 700,
              color: '#9F1239',
              margin: '0 auto 20px auto',
            }}
          >
            {error?.message || 'Terjadi kesalahan saat menghubungi API publik.'}
          </p>

          <div className="flex justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => reset()}
              className="btn-pop btn-pop-pink"
            >
              ↻ Coba Muat Ulang
            </button>
            <Link href="/" className="btn-pop btn-pop-white">
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
