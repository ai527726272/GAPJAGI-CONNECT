
export default function EpsTopikPage() {
  const materi = [
    {
      nomor: "01",
      judul: "Apa Itu EPS-TOPIK?",
      deskripsi:
        "Mengenal program G-to-G Korea dan ujian kemampuan bahasa Korea sebagai salah satu tahapan seleksi."
    },
    {
      nomor: "02",
      judul: "Persiapan Ujian",
      deskripsi:
        "Pelajari kosakata, tata bahasa, membaca, dan latihan soal untuk mempersiapkan diri menghadapi ujian."
    },
    {
      nomor: "03",
      judul: "Tahapan Seleksi",
      deskripsi:
        "Kenali tahapan umum mulai dari pendaftaran, ujian bahasa Korea, hingga proses seleksi berikutnya."
    },
    {
      nomor: "04",
      judul: "Informasi Kelulusan",
      deskripsi:
        "Ikuti informasi pengumuman hasil ujian dan perkembangan proses seleksi CPMI Korea."
    }
  ];

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold tracking-wide">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>
          <a
            href="/"
            className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Kembali ke Beranda
          </a>
        </div>
      </header>

      <section className="bg-[#17243a] px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            Pusat Informasi Korea
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Persiapkan Langkahmu Menuju Korea Selatan
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Pelajari informasi EPS-TOPIK, persiapan ujian, dan tahapan
            seleksi calon pekerja migran Indonesia ke Korea Selatan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            Materi dan Panduan
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Jelajahi EPS-TOPIK
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {materi.map((item) => (
            <article
              key={item.nomor}
              className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
            >
              <p className="text-sm font-bold text-yellow-600">
                {item.nomor}
              </p>
              <h3 className="mt-4 text-xl font-bold">
                {item.judul}
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                {item.deskripsi}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#e9e5d9] p-7">
          <h3 className="text-xl font-bold">Penting untuk Diperhatikan</h3>
          <p className="mt-3 leading-7 text-gray-700">
            Jadwal, persyaratan, dan ketentuan seleksi dapat berubah.
            Selalu periksa pengumuman resmi dari BP2MI dan HRD Korea.
          </p>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-7 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Informasi dan edukasi Korea.
      </footer>
    </main>
  );
}

