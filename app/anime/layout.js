// app/anime/layout.js
export default function AnimeLayout({ children }) {
  return (
    <section>
      {/* Banner Retro Tabloid */}
      <div style={{
        background: '#FFFFFF',
        border: '3px solid var(--retro-black)',
        boxShadow: '4px 4px 0px var(--retro-black)',
        padding: '16px 20px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '15px',
            background: 'var(--retro-red)',
            color: '#FFFFFF',
            padding: '2px 8px',
            display: 'inline-block',
            fontWeight: 'bold'
          }}>
            // NESTED LAYOUT: ANIME DATABASE DIRECTORY
          </div>
          <p style={{
            fontFamily: 'var(--font-retro-heading)',
            fontSize: '15px',
            fontWeight: 800,
            margin: '4px 0 0 0',
            color: 'var(--retro-black)'
          }}>
            PENGAWASAN FREKUENSI CRT &bull; MONITORING SERIAL MUSIM GUGUR
          </p>
        </div>

        <span style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '14px',
          background: 'var(--retro-cream)',
          border: '2px solid var(--retro-black)',
          padding: '4px 10px',
          fontWeight: 'bold'
        }}>
          ROUTER: app/anime/layout.js
        </span>
      </div>

      {children}
    </section>
  );
}
