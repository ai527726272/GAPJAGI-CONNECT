export default function EPSTopikPage() {
  const materi = [
    {
      nomor: "01",
      judul: "Pengenalan EPS-TOPIK",
      deskripsi:
        "Mengenal sistem ujian bahasa Korea untuk calon pekerja migran.",
    },
    {
      nomor: "02",
      judul: "Kosakata Bahasa Korea",
      deskripsi:
        "Pelajari kosakata dasar yang sering digunakan dalam kehidupan sehari-hari.",
    },
    {
      nomor: "03",
      judul: "Latihan Membaca",
      deskripsi:
        "Berlatih memahami tulisan dan kalimat bahasa Korea.",
    },
    {
      nomor: "04",
      judul: "Persiapan Ujian",
      deskripsi:
        "Panduan belajar dan persiapan menghadapi EPS-TOPIK.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              GAPJAGI<span className="text-[#d4b76d]">.</span>
            </h1>
            <p className="text-[10px] tracking-[3px] text-gray-500">
              CONNECT
            </p>
          </div>
          <a
            href="/"
            className="rounded-full bg-[#17243a] px-5 py-3 text-sm text-white"
          >
            ← Beranda
          </a>
        </div>
      </header>

      <section className="bg-[#17243a] px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-5 text-xs tracking-[4px] text-[#d4b76d]">
            PROGRAM INFORMASI KOREA
          </p>
          <h2 className="text-4xl font-semibold md:text-6xl">
            EPS-TOPIK
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Pusat informasi, materi pembelajaran, dan panduan
            persiapan ujian bahasa Korea bagi calon pekerja
            migran Indonesia.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs tracking-[3px] text-[#bd9b50]">
          LEARNING CENTER
        </p>
        <h2 className="mt-4 text-3xl font-semibold">
          Materi dan Persiapan
        </h2>
        <p className="mt-4 leading-7 text-gray-600">
          Mulai perjalanan belajarmu melalui materi berikut.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {materi.map((item) => (
            <article
              key={item.nomor}
              className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
            >
              <p className="text-sm font-semibold text-[#bd9b50]">
                {item.nomor}
              </p>
              <h3 className="mt-4 text-xl font-semibold">
                {item.judul}
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                {item.deskripsi}
              </p>
              <span className="mt-6 inline-block text-sm font-semibold text-[#bd9b50]">
                Segera hadir →
              </span>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-10 text-center text-sm text-gray-300">
        GAPJAGI CONNECT · Korea Information & Education Portal
      </footer>
    </main>
  );
}
