export default function LoadingJelajah() {
  return (
    <div style={{ marginTop: '32px' }}>
      <div className="retro-window" style={{ marginBottom: '24px' }}>
        <div className="retro-window-bar">
          <span>⏳ LOADING DATA // API PUBLIK JIKAN</span>
          <div className="window-dots">
            <span className="window-btn-sq">...</span>
          </div>
        </div>
        <div className="retro-window-body">
          <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '20px', margin: 0 }} className="animate-pulse">
            Sedang mengambil daftar Top Anime dari api.jikan.moe...
          </p>
        </div>
      </div>

      <div className="anime-retro-grid">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="anime-window-card animate-pulse"
            style={{ height: '340px', background: '#EAE4CF' }}
          >
            <div className="retro-window-bar dark">
              <span>LOADING CHANNEL #{n}...</span>
            </div>
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ height: '170px', background: '#D6CEB8', borderRadius: '8px', border: '2px solid #141414' }} />
              <div style={{ height: '64px', background: '#D6CEB8', borderRadius: '8px', border: '2px solid #141414' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
