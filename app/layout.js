// app/layout.js
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'AniNexus — Retro Anime Magazine & Observation Report',
  description:
    'Aplikasi katalog anime bertema Retro Vintage Magazine yang dibangun dengan Next.js 16 App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bungee&family=Chakra+Petch:wght@500;700;800&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="retro-page-wrapper">
          {/* Header Marquee Top Strip */}
          <div className="retro-ticker-tape">
            <span>ANINEXUS CHRONICLE // RETRO ANIME REPORT VOL.003</span>
            <span>★ SPECIAL WEEKLY BROADCAST EDITION ★</span>
            <span>NEXT.JS 16 APP ROUTER // CURATED ARCHIVE</span>
            <span>COMMUNITY RATED ARCHIVES</span>
          </div>

          <Navbar />

          <main className="app-container">
            {children}
          </main>

          <footer className="retro-footer">
            <div className="footer-warning-strip">
              <span>★ ANINEXUS WEEKLY TABLOID &bull; DOKUMENTASI RESMI PRAKTIKUM WEB 2026 ★</span>
            </div>
            <p className="footer-text">
              <strong>ANINEXUS MAGAZINE &copy; 2026</strong> &mdash; Tugas Terstruktur Modul 3 Praktikum Pemrograman Web
            </p>
            <p className="footer-subtext">
              DIKEMBANGKAN DENGAN NEXT.JS 16 APP ROUTER // TEKNIK INFORMATIKA UNPAS
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
