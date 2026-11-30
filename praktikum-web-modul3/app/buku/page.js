// app/buku/page.js
import { daftarBuku } from '@/data/buku';
import FilterBuku from '@/components/FilterBuku';

export const metadata = {
  title: 'Katalog Buku — BacaKampus',
  description: 'Daftar koleksi buku pemrograman, sistem, web, dan UI/UX di BacaKampus.',
};

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih salah satu kategori untuk memfilter, atau klik buku untuk melihat detail dan lokasi raknya.
      </p>

      {/* Latihan 2: Komponen FilterBuku ('use client') dengan useState */}
      <FilterBuku daftarBukuAwal={daftarBuku} />
    </div>
  );
}
