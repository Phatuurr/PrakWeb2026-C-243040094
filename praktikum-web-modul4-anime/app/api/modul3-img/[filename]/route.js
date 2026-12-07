import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

// GET /api/modul3-img/[filename]
// Mengambil file gambar langsung dari public/img proyek Modul 3 (praktikum-web-modul3-anime)
export async function GET(_request, { params }) {
  const { filename } = await params;
  const safeName = path.basename(filename);
  const ext = path.extname(safeName).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const kandidatPath = [
    path.join(process.cwd(), 'public', 'img', safeName),
    path.resolve(process.cwd(), '..', 'praktikum-web-modul3-anime', 'public', 'img', safeName),
  ];

  for (const filePath of kandidatPath) {
    try {
      const buffer = await readFile(filePath);
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    } catch {
      // Lanjut cek kandidat path berikutnya
    }
  }

  return NextResponse.json(
    { pesan: `Gambar ${safeName} tidak ditemukan.` },
    { status: 404 }
  );
}
