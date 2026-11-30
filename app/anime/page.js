// app/anime/page.js
import { daftarAnime } from '@/data/anime';
import KatalogFilter from '@/components/KatalogFilter';

export const metadata = {
  title: 'Katalog Anime Lengkap — AniNexus',
  description: 'Daftar lengkap anime pilihan beserta sinopsis dan genre.',
};

export default function AnimeKatalogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Katalog Anime Populer</h1>
        <p className="mt-1 text-sm text-slate-400">
          Gunakan filter kategori atau kolom pencarian untuk menemukan serial yang ingin kamu tonton.
        </p>
      </div>

      {/* Komponen Client Interaktif: KatalogFilter ('use client') */}
      <KatalogFilter daftarAnimeAwal={daftarAnime} />
    </div>
  );
}

