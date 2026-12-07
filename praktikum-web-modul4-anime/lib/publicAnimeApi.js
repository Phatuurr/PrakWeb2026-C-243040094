import dns from 'node:dns';

// Mengatasi error "fetch failed" di Node.js Windows akibat resolusi IPv6 yang lambat/timeout
try {
  dns.setDefaultResultOrder('ipv4first');
} catch {
  // Abaikan jika environment tidak mendukung
}

const REQUEST_HEADERS = {
  Accept: 'application/json',
  'User-Agent': 'AniDeck-NextJS-Praktikum/1.0',
};

function formatErrorDetail(err) {
  const code = err?.cause?.code || err?.code || '';
  return code ? `${err.message} (${code})` : err?.message || 'Unknown network error';
}

async function fetchJikanTopAnime() {
  const res = await fetch('https://api.jikan.moe/v4/top/anime?limit=6', {
    cache: 'no-store',
    headers: REQUEST_HEADERS,
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`Jikan API status ${res.status}`);
  }

  const json = await res.json();
  return {
    sumber: 'Jikan API v4 (MyAnimeList)',
    endpoint: 'api.jikan.moe/v4/top/anime',
    data: json.data || [],
  };
}

async function fetchAniListTopAnime() {
  const query = `
    query {
      Page(page: 1, perPage: 6) {
        media(type: ANIME, sort: SCORE_DESC) {
          id
          idMal
          title {
            romaji
            english
            native
          }
          averageScore
          episodes
          format
          seasonYear
          status
          description(asHtml: false)
          genres
          coverImage {
            large
            extraLarge
          }
          studios(isMain: true) {
            nodes {
              name
            }
          }
        }
      }
    }
  `;

  const res = await fetch('https://graphql.anilist.co', {
    method: 'POST',
    cache: 'no-store',
    headers: {
      ...REQUEST_HEADERS,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`AniList API status ${res.status}`);
  }

  const json = await res.json();
  const list = json?.data?.Page?.media || [];

  const normalized = list.map((item, idx) => ({
    mal_id: item.idMal || item.id,
    anilist_id: item.id,
    rank: idx + 1,
    title: item.title?.english || item.title?.romaji || 'Anime',
    title_japanese: item.title?.native || item.title?.romaji,
    score: item.averageScore ? (item.averageScore / 10).toFixed(2) : 'N/A',
    episodes: item.episodes,
    type: item.format || 'TV',
    year: item.seasonYear || '-',
    status: item.status || 'FINISHED',
    synopsis: (item.description || '').replace(/<[^>]+>/g, ''),
    studios: (item.studios?.nodes || []).map((s) => ({ name: s.name })),
    genres: (item.genres || []).map((name, gIdx) => ({ mal_id: gIdx + 1, name })),
    images: {
      jpg: {
        large_image_url: item.coverImage?.extraLarge || item.coverImage?.large,
        image_url: item.coverImage?.large,
      },
    },
  }));

  return {
    sumber: 'AniList Public GraphQL API',
    endpoint: 'graphql.anilist.co',
    data: normalized,
  };
}

export async function ambilTopAnimePublik() {
  try {
    return await fetchJikanTopAnime();
  } catch (errJikan) {
    try {
      return await fetchAniListTopAnime();
    } catch (errAniList) {
      throw new Error(
        `Gagal menghubungi API Publik Anime. Jikan: ${formatErrorDetail(errJikan)} | AniList: ${formatErrorDetail(errAniList)}`
      );
    }
  }
}

export async function ambilDetailAnimePublik(id) {
  try {
    const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
      cache: 'no-store',
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(10000),
    });

    if (res.status === 404) {
      return null;
    }
    if (!res.ok) {
      throw new Error(`Jikan API status ${res.status}`);
    }
    const json = await res.json();
    return json.data || null;
  } catch (errJikan) {
    // Fallback ke AniList mencari berdasarkan idMal atau id
    try {
      const query = `
        query ($id: Int) {
          Media(idMal: $id, type: ANIME) {
            id
            idMal
            title { romaji english native }
            averageScore
            episodes
            format
            seasonYear
            status
            description(asHtml: false)
            genres
            startDate { year month day }
            coverImage { large extraLarge }
            studios(isMain: true) { nodes { name } }
          }
        }
      `;

      const res = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        cache: 'no-store',
        headers: {
          ...REQUEST_HEADERS,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, variables: { id: Number(id) } }),
        signal: AbortSignal.timeout(10000),
      });

      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`AniList API status ${res.status}`);

      const json = await res.json();
      const item = json?.data?.Media;
      if (!item) return null;

      return {
        mal_id: item.idMal || item.id,
        rank: '-',
        title: item.title?.english || item.title?.romaji || 'Anime',
        title_japanese: item.title?.native || item.title?.romaji,
        score: item.averageScore ? (item.averageScore / 10).toFixed(2) : 'N/A',
        episodes: item.episodes,
        status: item.status || 'Finished Airing',
        aired: {
          string: item.seasonYear ? `Tahun ${item.seasonYear}` : '-',
        },
        synopsis: (item.description || '').replace(/<[^>]+>/g, ''),
        genres: (item.genres || []).map((name, gIdx) => ({ mal_id: gIdx + 1, name })),
        images: {
          jpg: {
            large_image_url: item.coverImage?.extraLarge || item.coverImage?.large,
            image_url: item.coverImage?.large,
          },
        },
      };
    } catch (errAniList) {
      throw new Error(
        `Gagal memuat detail anime. Jikan: ${formatErrorDetail(errJikan)} | AniList: ${formatErrorDetail(errAniList)}`
      );
    }
  }
}
