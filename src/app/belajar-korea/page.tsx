
export default function BelajarKoreaPage() {
  const materi = [
    {
      nomor: "01",
      judul: "Hangul",
      deskripsi: "Mengenal huruf vokal dan konsonan Korea."
    },
    {
      nomor: "02",
      judul: "Kosakata Dasar",
      deskripsi: "Belajar kosakata sehari-hari."
    },
    {
      nomor: "03",
      judul: "Percakapan",
      deskripsi: "Belajar percakapan sederhana bahasa Korea."
    },
    {
      nomor: "04",
      judul: "Tata Bahasa",
      deskripsi: "Memahami dasar tata bahasa Korea."
    }
  ];

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="bg-white border-b p-6">
        <h1 className="text-xl font-bold">
          GAPJAGI<span className="text-[#d4b76d]">.</span>
        </h1>
        <a href="/" className="text-sm text-gray-500">
          ← Kembali ke Beranda
        </a>
      </header>

      <section className="bg-[#17243a] px-6 py-16 text-white">
        <p className="text-xs tracking-widest text-[#d4b76d]">
          LEARNING CENTER
        </p>
        <h2 className="mt-4 text-4xl font-bold">
          Belajar Bahasa Korea
        </h2>
        <p className="mt-5 text-gray-300">
          Materi bahasa Korea dari dasar hingga persiapan EPS-TOPIK.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold">
          Daftar Materi
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {materi.map((item) => (
            <div key={item.nomor}
              className="rounded-xl border border-[#e5dfd0] bg-white p-6">
              <p className="text-[#bd9b50]">{item.nomor}</p>
              <h3 className="mt-4 text-xl font-bold">
                {item.judul}
              </h3>
              <p className="mt-3 text-sm text-gray-500">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
