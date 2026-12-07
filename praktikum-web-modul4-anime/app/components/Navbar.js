'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuNavigasi = [
  { href: '/', label: 'Katalog Anime' },
  { href: '/jelajah', label: 'Jelajah API (Jikan)' },
  { href: '/api/anime', label: 'JSON API', external: true },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="retro-nav-wrap">
      <div className="retro-nav-inner">
        <Link href="/" className="retro-brand">
          <span className="retro-brand-name">AniNexus</span>
        </Link>

        <nav className="retro-nav-pills">
          {menuNavigasi.map((item) => {
            if (item.external) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  className="retro-pill-link"
                >
                  {item.label} ↗
                </Link>
              );
            }

            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`retro-pill-link ${aktif ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
