// app/kontak/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Kontak & Jam Layanan — BacaKampus',
  description: 'Informasi jam layanan dan kontak pustakawan BacaKampus.',
};

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak &amp; Layanan Pustakawan</h1>
        <p className="mt-2 text-slate-600">
          Butuh bantuan mencari referensi skripsi, peminjaman buku, atau akses e-journal?
          Hubungi tim pustakawan kami atau kunjungi ruang layanan langsung.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Kartu Jam Operasional */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">⏰ Jam Operasional</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li className="flex justify-between border-b border-slate-100 pb-1">
              <span>Senin &ndash; Kamis:</span>
              <span className="font-medium text-slate-800">08.00 &ndash; 16.30 WIB</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1">
              <span>Jumat:</span>
              <span className="font-medium text-slate-800">08.00 &ndash; 16.00 WIB</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1">
              <span>Sabtu:</span>
              <span className="font-medium text-slate-800">09.00 &ndash; 13.00 WIB</span>
            </li>
            <li className="flex justify-between text-amber-700">
              <span>Minggu &amp; Libur Nasional:</span>
              <span className="font-medium">Tutup</span>
            </li>
          </ul>
        </div>

        {/* Kartu Kontak Pustakawan */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">👤 Kontak Pustakawan</h2>
          <div className="mt-3 space-y-3 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-800">R. Sandhika Galih Amalga, ST., MT.</p>
              <p className="text-xs text-slate-500">Kepala Unit Perpustakaan &amp; Arsip Digital</p>
            </div>
            <div className="space-y-1">
              <p>
                📧 Email:{' '}
                <a href="mailto:perpustakaan@unpas.ac.id" className="text-slate-900 underline hover:text-blue-600">
                  perpustakaan@unpas.ac.id
                </a>
              </p>
              <p>📱 WhatsApp Helpdesk: <span className="font-mono text-slate-800">+62 812-3456-7890</span></p>
              <p>📍 Meja Bantuan: Gedung D Lantai 1, Lab TI Unpas</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          href="/buku"
          className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Lihat Katalog Buku
        </Link>
        <Link
          href="/buku/tidak-ada"
          className="inline-block rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Uji Halaman 404
        </Link>
      </div>
    </div>
  );
}

