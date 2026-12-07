import Navbar from './components/Navbar';
import './globals.css';

export const metadata = {
  title: 'AniNexus — Katalog Anime Retro (Modul 4 Next.js 16)',
  description:
    'Tugas Terstruktur Modul 4: Data Fetching API Publik & Route Handlers CRUD dengan tema Retro Katalog Anime.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bungee&family=Chakra+Petch:ital,wght@0,500;0,700;1,700&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main className="retro-shell">{children}</main>
        <footer className="retro-footer">
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', marginBottom: '4px' }}>
            ANINEXUS // RETRO ANIME CATALOG
          </div>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '16px', color: '#52525B' }}>
            Tugas Terstruktur Modul 4 &mdash; Next.js 16 App Router &amp; Route Handlers API
          </div>
        </footer>
      </body>
    </html>
  );
}
