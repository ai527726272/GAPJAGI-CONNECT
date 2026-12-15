
export default function BeritaKoreaPage() {
  const kategori = [
    {
      nomor: "01",
      judul: "Informasi G-to-G Korea",
      deskripsi:
        "Perkembangan program penempatan pekerja migran Indonesia ke Korea Selatan."
    },
    {
      nomor: "02",
      judul: "Pengumuman EPS-TOPIK",
      deskripsi:
        "Informasi jadwal ujian, hasil seleksi, dan pengumuman terkait EPS-TOPIK."
    },
    {
      nomor: "03",
      judul: "Informasi CPMI",
      deskripsi:
        "Kabar terbaru mengenai tahapan seleksi dan proses penempatan CPMI."
    },
    {
      nomor: "04",
      judul: "Kehidupan di Korea",
      deskripsi:
        "Informasi budaya, kehidupan sehari-hari, dan lingkungan kerja di Korea Selatan."
    }
  ];

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>
          <a href="/" className="rounded-full border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100">
            Kembali ke Beranda
          </a>
        </div>
      </header>

      <section className="bg-[#17243a] px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            Korea News Center
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Berita dan Informasi Terbaru Korea
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Ikuti perkembangan informasi Korea Selatan, program G-to-G,
            EPS-TOPIK, dan kabar penting bagi calon pekerja migran Indonesia.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
          Kategori Berita
        </p>
        <h2 className="mb-10 mt-2 text-3xl font-bold">
          Jelajahi Informasi Korea
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {kategori.map((item) => (
            <article key={item.nomor} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold text-yellow-600">{item.nomor}</p>
              <h3 className="mt-4 text-xl font-bold">{item.judul}</h3>
              <p className="mt-3 leading-7 text-gray-600">{item.deskripsi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold">Pusat Informasi Resmi</h2>
          <p className="mt-3 max-w-2xl leading-7 text-gray-600">
            Pastikan informasi mengenai seleksi dan penempatan selalu
            diperiksa melalui kanal resmi penyelenggara.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="https://bp2mi.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#17243a] px-6 py-3 text-sm font-semibold text-white hover:bg-[#263b5b]"
            >
              Website BP2MI
            </a>
            <a
              href="https://www.hrdkorea.or.kr/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold hover:bg-gray-100"
            >
              Website HRD Korea
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-7 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Informasi Korea.
      </footer>
    </main>
  );
}
