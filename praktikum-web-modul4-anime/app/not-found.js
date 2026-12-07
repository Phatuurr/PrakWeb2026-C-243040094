import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ marginTop: '48px', maxWidth: '580px', marginLeft: 'auto', marginRight: 'auto' }}>
      <div className="retro-window">
        <div className="retro-window-bar pink">
          <span>404 // HALAMAN TIDAK DITEMUKAN</span>
          <div className="window-dots">
            <span className="window-btn-sq">×</span>
          </div>
        </div>
        <div className="retro-window-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '54px', color: 'var(--pop-pink)', textShadow: '3px 3px 0px #141414' }}>
            404
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, margin: '8px 0' }}>
            Data atau Halaman Tidak Ditemukan
          </h1>
          <p style={{ fontSize: '13px', color: '#52525B', margin: '0 0 24px 0' }}>
            Alamat URL yang kamu buka atau ID anime dari API publik tidak tersedia.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Link href="/" className="btn-pop btn-pop-pink">
              Kembali ke Katalog
            </Link>
            <Link href="/jelajah" className="btn-pop btn-pop-yellow">
              Ke Jelajah API Publik
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
