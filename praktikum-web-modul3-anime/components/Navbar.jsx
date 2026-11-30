// components/Navbar.jsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigasi = [
  { href: '/', label: '01 // Beranda' },
  { href: '/anime', label: '02 // Katalog CRT' },
  { href: '/jadwal', label: '03 // Jadwal Simulcast' },
  { href: '/tentang', label: '04 // Dokumen Spesifikasi' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="app-header">
      <nav className="nav-wrapper">
        <Link href="/" className="brand-logo">
          <span className="brand-badge">ANX</span>
          <div>
            <div className="brand-title">ANINEXUS</div>
            <div className="brand-tag">RETRO ANIME GAZETTE</div>
          </div>
        </Link>

        <ul className="nav-list">
          {navigasi.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link ${aktif ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
