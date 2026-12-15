
export default function BeritaKoreaPage() {
  const berita = [
    {
      nomor: "01",
      judul: "Informasi Program G-to-G Korea",
      deskripsi: "Informasi dan perkembangan program penempatan pekerja Indonesia ke Korea."
    },
    {
      nomor: "02",
      judul: "Update EPS-TOPIK",
      deskripsi: "Informasi terbaru seputar ujian bahasa Korea."
    },
    {
      nomor: "03",
      judul: "Informasi Ketenagakerjaan",
      deskripsi: "Berita dan informasi dunia kerja di Korea Selatan."
    },
    {
      nomor: "04",
      judul: "Kehidupan di Korea",
      deskripsi: "Informasi budaya dan kehidupan sehari-hari di Korea Selatan."
    }
  ];

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="border-b bg-white p-6">
        <h1 className="text-xl font-bold">
          GAPJAGI<span className="text-[#d4b76d]">.</span>
        </h1>
        <a href="/" className="text-sm text-gray-500">
          ← Kembali ke Beranda
        </a>
      </header>

      <section className="bg-[#17243a] px-6 py-16 text-white">
        <p className="text-xs tracking-widest text-[#d4b76d]">
          KOREA NEWS CENTER
        </p>
        <h2 className="mt-4 text-4xl font-bold">
          Berita Korea
        </h2>
        <p className="mt-5 max-w-xl text-gray-300">
          Pusat informasi, berita, dan perkembangan terbaru
          mengenai Korea Selatan.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold">
          Informasi dan Berita
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {berita.map((item) => (
            <article key={item.nomor}
              className="rounded-xl border border-[#e5dfd0] bg-white p-6">
              <p className="text-[#bd9b50]">{item.nomor}</p>
              <h3 className="mt-4 text-xl font-bold">
                {item.judul}
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                {item.deskripsi}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
