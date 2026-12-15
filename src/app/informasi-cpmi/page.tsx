
export default function InformasiCPMIPage() {
  const informasi = [
    {
      nomor: "01",
      judul: "Persyaratan CPMI Korea",
      deskripsi:
        "Kenali persyaratan umum, dokumen, dan ketentuan untuk mengikuti program penempatan pekerja migran Indonesia ke Korea Selatan."
    },
    {
      nomor: "02",
      judul: "Pendaftaran G-to-G Korea",
      deskripsi:
        "Pelajari gambaran proses pendaftaran program Government to Government Korea dan tahapan seleksi awal."
    },
    {
      nomor: "03",
      judul: "EPS-TOPIK dan Skill Test",
      deskripsi:
        "Pahami tahapan ujian bahasa Korea, skill test, serta informasi hasil seleksi."
    },
    {
      nomor: "04",
      judul: "Medical Check Up (MCU)",
      deskripsi:
        "Kenali pemeriksaan kesehatan dan pentingnya mengikuti ketentuan pemeriksaan resmi."
    },
    {
      nomor: "05",
      judul: "Sending Line (SLC)",
      deskripsi:
        "Pelajari informasi SLC dan proses setelah data calon pekerja dikirimkan kepada pihak Korea."
    },
    {
      nomor: "06",
      judul: "Proses Penempatan",
      deskripsi:
        "Kenali tahapan lanjutan, persiapan keberangkatan, dan informasi sebelum bekerja di Korea Selatan."
    }
  ];

  const faq = [
    {
      tanya: "Apakah lulus EPS-TOPIK pasti berangkat ke Korea?",
      jawab:
        "Tidak. Kelulusan EPS-TOPIK merupakan salah satu tahapan seleksi dan tidak menjamin penempatan kerja."
    },
    {
      tanya: "Apa itu SLC?",
      jawab:
        "SLC atau Standard Labor Contract merupakan istilah yang digunakan dalam proses kontrak kerja. Ikuti informasi resmi mengenai tahapan dan status masing-masing peserta."
    },
    {
      tanya: "Di mana mendapatkan informasi resmi?",
      jawab:
        "Pantau pengumuman BP2MI, KP2MI, HRD Korea, dan kanal resmi program G-to-G Korea."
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
            Pusat Informasi CPMI
          </p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Panduan Calon Pekerja Migran Indonesia ke Korea
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Temukan informasi seputar program G-to-G Korea, tahapan seleksi,
            pemeriksaan kesehatan, SLC, hingga proses penempatan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
          Panduan dan Informasi
        </p>
        <h2 className="mb-10 mt-2 text-3xl font-bold">
          Tahapan dan Persiapan CPMI
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {informasi.map((item) => (
            <article key={item.nomor} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold text-yellow-600">{item.nomor}</p>
              <h3 className="mt-4 text-xl font-bold">{item.judul}</h3>
              <p className="mt-3 leading-7 text-gray-600">{item.deskripsi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            FAQ
          </p>
          <h2 className="mb-8 mt-2 text-3xl font-bold">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="space-y-5">
            {faq.map((item, index) => (
              <article key={index} className="rounded-xl border border-gray-200 p-6">
                <h3 className="font-bold">{item.tanya}</h3>
                <p className="mt-3 leading-7 text-gray-600">{item.jawab}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl bg-[#e9e5d9] p-7">
          <h3 className="text-xl font-bold">Perhatikan Informasi Resmi</h3>
          <p className="mt-3 leading-7 text-gray-700">
            Informasi di halaman ini merupakan panduan umum. Persyaratan,
            jadwal, dan prosedur dapat berubah sesuai ketentuan resmi.
            Selalu periksa pengumuman instansi penyelenggara.
          </p>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-7 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Informasi CPMI Korea.
      </footer>
    </main>
  );
}
