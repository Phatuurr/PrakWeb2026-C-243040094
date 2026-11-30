// components/TombolBookmark.jsx
'use client';

import { useState } from 'react';

export default function TombolBookmark({ judulAnime }) {
  const [tersimpan, setTersimpan] = useState(false);
  const [jumlahFavorit, setJumlahFavorit] = useState(1420);

  const toggleBookmark = () => {
    if (tersimpan) {
      setTersimpan(false);
      setJumlahFavorit((prev) => prev - 1);
    } else {
      setTersimpan(true);
      setJumlahFavorit((prev) => prev + 1);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
      <button
        type="button"
        onClick={toggleBookmark}
        style={{
          background: tersimpan ? 'var(--retro-red)' : '#FFFFFF',
          color: tersimpan ? '#FFFFFF' : 'var(--retro-black)',
          fontFamily: 'var(--font-retro-heading)',
          fontSize: '14px',
          fontWeight: 900,
          textTransform: 'uppercase',
          padding: '10px 20px',
          border: '3px solid var(--retro-black)',
          boxShadow: '4px 4px 0px var(--retro-black)',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <span>{tersimpan ? '★' : '☆'}</span>
        <span>{tersimpan ? 'DISIMPAN DI WATCHLIST' : '+ SIMPAN KE WATCHLIST'}</span>
      </button>

      <div style={{
        fontFamily: 'var(--font-pixel)',
        fontSize: '16px',
        color: 'var(--retro-black)',
        background: '#FFFFFF',
        padding: '6px 14px',
        border: '2px solid var(--retro-black)'
      }}>
        LOGGED ARCHIVE: <strong style={{ color: 'var(--retro-red)' }}>{jumlahFavorit.toLocaleString('id-ID')}</strong> PROXIES MENYIMPAN {judulAnime}
      </div>
    </div>
  );
}
