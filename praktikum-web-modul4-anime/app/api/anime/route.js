import { NextResponse } from 'next/server';
import { getSemuaAnime } from '@/lib/animeStore';

// GET /api/anime, /api/anime?cari=frieren, atau /api/anime?genre=Aksi
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const genre = (searchParams.get('genre') || '').trim();

  let hasil = getSemuaAnime();

  if (kataKunci) {
    hasil = hasil.filter(
      (a) =>
        a.judul.toLowerCase().includes(kataKunci) ||
        a.studio.toLowerCase().includes(kataKunci)
    );
  }

  if (genre && genre !== 'Semua') {
    hasil = hasil.filter((a) => a.genre.toLowerCase() === genre.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/anime untuk menambah entri anime baru ke katalog
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = (body.judul || '').trim();
    const studio = (body.studio || '').trim();
    const genre = (body.genre || 'Aksi').trim();
    const episode = Number(body.episode);
    const rating = Number(body.rating);
    const poster = (body.poster || '').trim() || '/posters/default.svg';
    const catatan =
      (body.catatan || '').trim() ||
      `Serial ${genre} produksi ${studio} berjumlah ${episode} episode.`;

    if (!judul || !studio || !episode || episode <= 0 || Number.isNaN(rating) || rating < 1 || rating > 10) {
      return NextResponse.json(
        {
          pesan:
            'Judul, studio, episode (> 0), dan rating (1 - 10) wajib diisi dengan benar.',
        },
        { status: 400 }
      );
    }

    const daftarAnime = getSemuaAnime();
    const idBaru =
      daftarAnime.length > 0
        ? Math.max(...daftarAnime.map((a) => a.id)) + 1
        : 1;

    const animeBaru = {
      id: idBaru,
      judul,
      studio,
      genre,
      episode,
      rating: Number(rating.toFixed(1)),
      ditonton: Boolean(body.ditonton),
      poster,
      catatan,
    };

    daftarAnime.push(animeBaru);

    return NextResponse.json(
      { pesan: 'Anime berhasil ditambahkan ke katalog.', data: animeBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
