// components/FilterBuku.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

const kategoriList = ['Semua', 'Pemrograman', 'Web', 'UI/UX', 'Sistem', 'Umum'];

export default function FilterBuku({ daftarBukuAwal }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  // Filter buku sesuai kategori yang dipilih
  const bukuTerfilter =
    kategoriAktif === 'Semua'
      ? daftarBukuAwal
      : daftarBukuAwal.filter((buku) => buku.kategori === kategoriAktif);

  return (
    <div>
      {/* Tombol-tombol Filter Kategori */}
      <div className="mt-4 flex flex-wrap gap-2">
        {kategoriList.map((kat) => {
          const aktif = kategoriAktif === kat;
          return (
            <button
              key={kat}
              type="button"
              onClick={() => setKategoriAktif(kat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                aktif
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {kat}
            </button>
          );
        })}
      </div>

      {/* Ringkasan status filter */}
      <p className="mt-3 text-xs text-slate-500">
        Menampilkan <strong>{bukuTerfilter.length}</strong> buku untuk kategori{' '}
        <span className="font-semibold text-slate-800">&ldquo;{kategoriAktif}&rdquo;</span>
      </p>

      {/* Grid Katalog Buku */}
      {bukuTerfilter.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Tidak ada buku yang ditemukan untuk kategori ini.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bukuTerfilter.map((buku) => (
            <div
              key={buku.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                    {buku.ikon}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      buku.status === 'Tersedia'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {buku.status}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-slate-900">
                  {buku.judul}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {buku.penulis} ({buku.tahun})
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                  {buku.ringkasan}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-500">
                  {buku.kategori}
                </span>
                <Link
                  href={`/buku/${buku.id}`}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Lihat Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

