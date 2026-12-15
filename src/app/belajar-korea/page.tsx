
export default function BelajarKoreaPage() {
  const materi = [
    {
      nomor: "01",
      judul: "Huruf Hangul",
      korea: "한글",
      deskripsi: "Belajar mengenal huruf vokal dan konsonan dalam bahasa Korea."
    },
    {
      nomor: "02",
      judul: "Kosakata Sehari-hari",
      korea: "일상 어휘",
      deskripsi: "Pelajari kosakata yang sering digunakan dalam kehidupan sehari-hari."
    },
    {
      nomor: "03",
      judul: "Percakapan Dasar",
      korea: "기초 회화",
      deskripsi: "Latihan percakapan sederhana untuk berkomunikasi dalam bahasa Korea."
    },
    {
      nomor: "04",
      judul: "Tata Bahasa",
      korea: "문법",
      deskripsi: "Memahami susunan kalimat dan tata bahasa Korea untuk pemula."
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
            Korean Learning Center
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Belajar Bahasa Korea dari Nol
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Mulai perjalanan belajar bahasa Korea dari mengenal Hangul,
            memahami kosakata, hingga mampu melakukan percakapan sederhana.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
          Materi Pembelajaran
        </p>
        <h2 className="mb-10 mt-2 text-3xl font-bold">
          Pilih Materi Belajarmu
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {materi.map((item) => (
            <article key={item.nomor} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold text-yellow-600">{item.nomor}</p>
              <h3 className="mt-4 text-xl font-bold">{item.judul}</h3>
              <p className="mt-2 text-2xl font-semibold text-[#b28a36]">{item.korea}</p>
              <p className="mt-3 leading-7 text-gray-600">{item.deskripsi}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-[#e9e5d9] p-7">
          <h3 className="text-xl font-bold">Tips Belajar</h3>
          <p className="mt-3 leading-7 text-gray-700">
            Luangkan waktu secara rutin untuk membaca Hangul, menghafal
            kosakata, dan berlatih membuat kalimat sederhana.
          </p>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-7 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Belajar dan berkembang bersama.
      </footer>
    </main>
  );
}
