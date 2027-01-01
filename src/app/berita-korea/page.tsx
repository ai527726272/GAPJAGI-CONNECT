
export default function BeritaKoreaPage() {
  const kategori = [
    {
      nomor: "01",
      judul: "Informasi G-to-G Korea",
      deskripsi:
        "Perkembangan program penempatan pekerja migran Indonesia ke Korea Selatan.",
      ikon: "🇰🇷"
    },
    {
      nomor: "02",
      judul: "Pengumuman EPS-TOPIK",
      deskripsi:
        "Informasi jadwal ujian, hasil seleksi, dan pengumuman terkait EPS-TOPIK.",
      ikon: "📝"
    },
    {
      nomor: "03",
      judul: "Informasi CPMI",
      deskripsi:
        "Kabar terbaru mengenai tahapan seleksi dan proses penempatan CPMI.",
      ikon: "📋"
    },
    {
      nomor: "04",
      judul: "Kehidupan di Korea",
      deskripsi:
        "Informasi budaya, kehidupan sehari-hari, dan lingkungan kerja di Korea Selatan.",
      ikon: "🏙️"
    }
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] text-stone-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-yellow-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6">
          <a href="/" className="text-lg font-extrabold tracking-tight md:text-xl">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </a>

          <a
            href="/"
            className="interactive-button rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-yellow-400 hover:bg-yellow-50"
          >
            ← Beranda
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-100 via-amber-50 to-[#fffdf7] px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-800 shadow-sm">
            <span>🇰🇷</span>
            Korea News Center
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-stone-900 md:text-6xl">
            Berita dan Informasi
            <span className="block text-yellow-600">
              Terbaru Korea
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 md:text-lg">
            Ikuti perkembangan informasi Korea Selatan, program G-to-G,
            EPS-TOPIK, dan kabar penting bagi calon pekerja migran Indonesia.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#kategori"
              className="interactive-button rounded-full bg-yellow-500 px-7 py-3.5 text-sm font-bold text-stone-900 shadow-lg shadow-yellow-500/20 transition hover:-translate-y-1 hover:bg-yellow-400"
            >
              Jelajahi Informasi →
            </a>
            <a
              href="#resmi"
              className="rounded-full border border-yellow-300 bg-white/70 px-7 py-3.5 text-sm font-bold text-stone-700 transition hover:bg-white"
            >
              Kanal Resmi
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-3 text-sm text-stone-600">
            <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
              Informasi Korea Selatan
            </span>
            <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
              EPS-TOPIK
            </span>
            <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
              G-to-G Korea
            </span>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section
        id="kategori"
        className="mx-auto max-w-6xl px-6 py-20"
      >
        <div className="mb-10 animate-fade-up">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-yellow-700">
            Kategori Berita
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
            Jelajahi Informasi Korea
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-stone-500">
            Temukan berbagai informasi penting seputar Korea Selatan
            melalui kategori berikut.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {kategori.map((item, index) => (
            <article
              key={item.nomor}
              className="interactive-card group relative overflow-hidden rounded-3xl border border-yellow-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-yellow-300 hover:shadow-xl hover:shadow-yellow-900/5 md:p-8"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yellow-50 transition duration-500 group-hover:scale-150 group-hover:bg-yellow-100" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-yellow-600">
                    {item.nomor}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-2xl transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    {item.ikon}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-stone-900 transition group-hover:text-yellow-700 md:text-2xl">
                  {item.judul}
                </h3>

                <p className="mt-3 leading-7 text-stone-500">
                  {item.deskripsi}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-yellow-700">
                  <span>Informasi kategori</span>
                  <span className="transition group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-yellow-200 bg-gradient-to-r from-yellow-100 to-amber-50 p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
              💡
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-stone-900">
                Tetap Periksa Informasi Terbaru
              </h3>
              <p className="mt-1 text-sm leading-7 text-stone-600">
                Informasi jadwal, persyaratan, dan hasil seleksi dapat berubah.
                Selalu periksa pengumuman dari penyelenggara resmi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUMBER RESMI */}
      <section
        id="resmi"
        className="border-y border-yellow-100 bg-white px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-yellow-700">
              Sumber Terpercaya
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-stone-900">
              Pusat Informasi Resmi
            </h2>
            <p className="mt-4 leading-7 text-stone-500">
              Gunakan kanal resmi berikut untuk memeriksa informasi
              mengenai program G-to-G Korea dan perkembangan
              ketenagakerjaan di Korea Selatan.
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <a
              href="https://kp2mi.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-card group flex items-center justify-between gap-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-100/70"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-yellow-700">
                  Indonesia
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-stone-900">
                  Website KP2MI
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Informasi resmi pekerja migran Indonesia.
                </p>
              </div>
              <span className="text-2xl text-yellow-700 transition group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="https://www.hrdkorea.or.kr/"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-card group flex items-center justify-between gap-4 rounded-2xl border border-yellow-200 bg-yellow-50/70 p-6 transition hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-100/70"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-yellow-700">
                  Korea Selatan
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-stone-900">
                  Website HRD Korea
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Informasi resmi Human Resources Development Service of Korea.
                </p>
              </div>
              <span className="text-2xl text-yellow-700 transition group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#29251c] px-6 py-9 text-center text-sm text-stone-300">
        <p className="font-bold tracking-wide text-white">
          GAPJAGI <span className="text-yellow-400">CONNECT</span>
        </p>
        <p className="mt-3 text-stone-400">
          Portal Informasi dan Edukasi Korea Selatan
        </p>
        <div className="mx-auto my-5 h-px max-w-xs bg-white/10" />
        <p className="text-xs text-stone-500">
          © 2027 GAPJAGI CONNECT. Informasi Korea.
        </p>
      </footer>
    </main>
  );
}
