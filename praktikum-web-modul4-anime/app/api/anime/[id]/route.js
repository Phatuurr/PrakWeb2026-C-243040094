import { NextResponse } from 'next/server';
import { getSemuaAnime, setSemuaAnime } from '@/lib/animeStore';

// GET /api/anime/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const anime = getSemuaAnime().find((a) => a.id === Number(id));

  if (!anime) {
    return NextResponse.json(
      { pesan: `Anime dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: anime }, { status: 200 });
}

// PATCH /api/anime/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const anime = getSemuaAnime().find((a) => a.id === Number(id));

  if (!anime) {
    return NextResponse.json(
      { pesan: `Anime dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (body.judul !== undefined) {
      const judulBaru = String(body.judul).trim();
      if (!judulBaru) {
        return NextResponse.json(
          { pesan: 'Judul anime tidak boleh kosong.' },
          { status: 400 }
        );
      }
      anime.judul = judulBaru;
    }

    if (body.ditonton !== undefined) {
      if (typeof body.ditonton !== 'boolean') {
        return NextResponse.json(
          { pesan: 'Field ditonton harus bertipe boolean (true/false).' },
          { status: 400 }
        );
      }
      anime.ditonton = body.ditonton;
    }

    if (body.rating !== undefined) {
      const ratingBaru = Number(body.rating);
      if (Number.isNaN(ratingBaru) || ratingBaru < 1 || ratingBaru > 10) {
        return NextResponse.json(
          { pesan: 'Rating harus berupa angka antara 1 sampai 10.' },
          { status: 400 }
        );
      }
      anime.rating = Number(ratingBaru.toFixed(1));
    }

    if (body.episode !== undefined) {
      const epBaru = Number(body.episode);
      if (Number.isNaN(epBaru) || epBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Jumlah episode harus lebih dari 0.' },
          { status: 400 }
        );
      }
      anime.episode = epBaru;
    }

    return NextResponse.json(
      { pesan: 'Data anime berhasil diperbarui.', data: anime },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/anime/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarAnime = getSemuaAnime();
  const ada = daftarAnime.some((a) => a.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Anime dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaAnime(daftarAnime.filter((a) => a.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Anime dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
