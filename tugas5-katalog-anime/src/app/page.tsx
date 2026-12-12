import { createAnime, deleteAnime, getAnimes, updateAnime } from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const keyword = q || "";
  const animes = await getAnimes(keyword);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#EFE4D1",
        padding: "32px 20px",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* MAIN DARK FRAME */}
      <main
        style={{
          width: "100%",
          maxWidth: "960px",
          backgroundColor: "#222120",
          borderRadius: "28px",
          padding: "28px 32px 34px",
          boxShadow: "0 20px 50px rgba(34,33,32,0.18)",
          border: "3px solid #222120",
        }}
      >
        {/* TOP BAR HEADER */}
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <span
            style={{
              backgroundColor: "#EA733B",
              color: "#222120",
              padding: "6px 14px",
              borderRadius: "999px",
              fontWeight: 800,
              fontSize: "12px",
              letterSpacing: "0.04em",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#222120",
              }}
            />
            PalurssNimek • ANIME ARCHIVE
          </span>

          <span
            style={{
              backgroundColor: "#EA733B",
              color: "#222120",
              padding: "6px 14px",
              borderRadius: "999px",
              fontWeight: 800,
              fontSize: "12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "#222120",
              }}
            />
            MODUL 5 • SUPABASE
          </span>
        </header>

        {/* HERO BANNER TITLE */}
        <section
          style={{
            backgroundColor: "#EFE4D1",
            color: "#222120",
            borderRadius: "22px",
            padding: "24px 28px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  margin: "0 0 6px 0",
                }}
              >
                PERSONAL WATCHLIST DATABASE
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <h1
                  style={{
                    fontSize: "clamp(26px, 4vw, 34px)",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    margin: 0,
                    letterSpacing: "-0.02em",
                  }}
                >
                  KATALOG ANIME
                </h1>
                <span
                  style={{
                    backgroundColor: "#EA733B",
                    color: "#222120",
                    padding: "5px 12px",
                    borderRadius: "8px",
                    fontSize: "13px",
                    fontWeight: 800,
                    letterSpacing: "0.02em",
                  }}
                >
                  CRUD + SEARCH
                </span>
              </div>
            </div>

            {/* PILL IDENTITAS */}
            <div
              style={{
                backgroundColor: "#EA733B",
                color: "#222120",
                padding: "9px 16px",
                borderRadius: "10px",
                fontWeight: 800,
                fontSize: "13px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span>Muhammad Fatur Rahman</span>
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "#EFE4D1",
                }}
              />
            </div>
          </div>
        </section>

        {/* GRID 2 KOLOM: FORM TAMBAH (KIRI) & PENCARIAN + DAFTAR (KANAN) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "22px",
            alignItems: "start",
          }}
        >
          {/* KOLOM KIRI: FORM CREATE */}
          <section
            style={{
              backgroundColor: "#EFE4D1",
              color: "#222120",
              borderRadius: "20px",
              padding: "22px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#222120",
                color: "#EFE4D1",
                padding: "5px 12px",
                borderRadius: "999px",
                fontSize: "11px",
                fontWeight: 800,
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: "#EA733B",
                }}
              />
              CREATE ENTRY
            </div>

            <h2
              style={{
                fontSize: "20px",
                fontWeight: 800,
                margin: "0 0 16px 0",
                letterSpacing: "-0.01em",
              }}
            >
              Tambah Koleksi Baru
            </h2>

            <form
              action={createAnime}
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "5px",
                  }}
                >
                  Judul Anime
                </label>
                <input
                  name="title"
                  placeholder="Contoh: Frieren, Jujutsu Kaisen..."
                  required
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "2px solid #222120",
                    backgroundColor: "#FAF4EA",
                    color: "#222120",
                    fontSize: "13px",
                    fontWeight: 600,
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "5px",
                  }}
                >
                  Genre
                </label>
                <select
                  name="genre"
                  defaultValue="Action"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "2px solid #222120",
                    backgroundColor: "#FAF4EA",
                    color: "#222120",
                    fontSize: "13px",
                    fontWeight: 700,
                    outline: "none",
                  }}
                >
                  <option value="Action">Action</option>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Slice of Life">Slice of Life</option>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Romance">Romance</option>
                </select>
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                  padding: "4px 0",
                }}
              >
                <input
                  type="checkbox"
                  name="isWatched"
                  style={{
                    width: "16px",
                    height: "16px",
                    accentColor: "#EA733B",
                  }}
                />
                Sudah selesai ditonton
              </label>

              <button
                type="submit"
                style={{
                  marginTop: "4px",
                  backgroundColor: "#EA733B",
                  color: "#222120",
                  border: "2px solid #222120",
                  borderRadius: "999px",
                  padding: "11px 18px",
                  fontSize: "13px",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#222120",
                  }}
                />
                Simpan ke Katalog
              </button>
            </form>
          </section>

          {/* KOLOM KANAN: SEARCH BAR & DAFTAR KOLEKSI */}
          <section
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {/* SEARCH BAR (PRISMA CONTAINS) */}
            <form
              method="GET"
              style={{
                display: "flex",
                gap: "8px",
                backgroundColor: "#2D2B2A",
                padding: "10px",
                borderRadius: "16px",
                border: "2px solid #3D3A38",
              }}
            >
              <input
                type="text"
                name="q"
                defaultValue={keyword}
                placeholder="Cari judul atau genre (Prisma contains)..."
                style={{
                  flex: 1,
                  padding: "9px 12px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#EFE4D1",
                  color: "#222120",
                  fontSize: "13px",
                  fontWeight: 600,
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#EA733B",
                  color: "#222120",
                  border: "none",
                  borderRadius: "10px",
                  padding: "9px 16px",
                  fontSize: "13px",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                Cari
              </button>
              {keyword && (
                <a
                  href="/"
                  style={{
                    backgroundColor: "#EFE4D1",
                    color: "#222120",
                    borderRadius: "10px",
                    padding: "9px 12px",
                    fontSize: "12px",
                    fontWeight: 800,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Reset
                </a>
              )}
            </form>

            {/* HEADER LIST */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#EFE4D1",
                  margin: 0,
                }}
              >
                Daftar Koleksi
              </h2>
              <span
                style={{
                  backgroundColor: "#EA733B",
                  color: "#222120",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 800,
                }}
              >
                {animes.length} Item
              </span>
            </div>

            {/* LIST ITEMS */}
            {animes.length === 0 ? (
              <div
                style={{
                  backgroundColor: "#2D2B2A",
                  borderRadius: "18px",
                  padding: "28px",
                  textAlign: "center",
                  color: "#EFE4D1",
                  fontSize: "13px",
                  border: "1px dashed #555",
                }}
              >
                {keyword
                  ? `Tidak ada anime yang cocok dengan kata kunci "${keyword}".`
                  : "Belum ada koleksi anime di database. Tambahkan lewat form di samping!"}
              </div>
            ) : (
              animes.map((anime) => (
                <div
                  key={anime.id}
                  style={{
                    backgroundColor: "#EFE4D1",
                    color: "#222120",
                    borderRadius: "18px",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {/* TOP PILLS: GENRE & STATUS WATCHED */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: "#EA733B",
                        color: "#222120",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 800,
                      }}
                    >
                      {anime.genre}
                    </span>

                    <span
                      style={{
                        backgroundColor: anime.isWatched
                          ? "#222120"
                          : "transparent",
                        color: anime.isWatched ? "#EFE4D1" : "#222120",
                        border: "2px solid #222120",
                        padding: "3px 10px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 800,
                      }}
                    >
                      {anime.isWatched ? "● Sudah Ditonton" : "○ Watchlist"}
                    </span>
                  </div>

                  {/* FORM UPDATE */}
                  <form
                    action={updateAnime}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <input type="hidden" name="id" value={anime.id} />
                    <input
                      name="title"
                      defaultValue={anime.title}
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        fontSize: "16px",
                        fontWeight: 800,
                        backgroundColor: "#FAF4EA",
                        color: "#222120",
                        border: "1.5px solid #222120",
                        borderRadius: "8px",
                        padding: "7px 10px",
                      }}
                    />
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <input
                        name="genre"
                        defaultValue={anime.genre}
                        style={{
                          flex: 1,
                          minWidth: "120px",
                          fontSize: "12px",
                          fontWeight: 700,
                          backgroundColor: "#FAF4EA",
                          color: "#222120",
                          border: "1.5px solid #222120",
                          borderRadius: "8px",
                          padding: "6px 10px",
                        }}
                      />
                      <label
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          name="isWatched"
                          defaultChecked={anime.isWatched}
                          style={{ accentColor: "#EA733B" }}
                        />
                        Selesai
                      </label>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "4px",
                      }}
                    >
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "#222120",
                          color: "#EFE4D1",
                          border: "none",
                          borderRadius: "999px",
                          padding: "7px 14px",
                          fontSize: "11px",
                          fontWeight: 800,
                          cursor: "pointer",
                        }}
                      >
                        Simpan Perubahan
                      </button>
                    </div>
                  </form>

                  {/* FORM DELETE */}
                  <form
                    action={deleteAnime}
                    style={{
                      borderTop: "1px dashed rgba(34,33,32,0.25)",
                      paddingTop: "8px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <input type="hidden" name="id" value={anime.id} />
                    <span style={{ fontSize: "11px", opacity: 0.7 }}>
                      ID #{anime.id}
                    </span>
                    <button
                      type="submit"
                      style={{
                        backgroundColor: "transparent",
                        color: "#C83E2B",
                        border: "none",
                        fontSize: "12px",
                        fontWeight: 800,
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      Hapus Anime
                    </button>
                  </form>
                </div>
              ))
            )}
          </section>
        </div>
      </main>
    </div>
  );
}