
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
      judul: "Psikotest",
      deskripsi:
        "Psikotest menjadi tahapan yang perlu diikuti sebelum proses sending data. Perhatikan jadwal, mekanisme pelaksanaan, dan ketentuan dari penyelenggara."
    },
    {
      nomor: "05",
      judul: "Medical Check Up (MCU)",
      deskripsi:
        "Kenali pemeriksaan kesehatan dan pentingnya mengikuti ketentuan pemeriksaan resmi."
    },
    {
      nomor: "06",
      judul: "Sending Data dan SLC",
      deskripsi:
        "Pelajari proses pengiriman data calon pekerja ke HRD Korea, proses masuk roster, dan informasi Standard Labor Contract (SLC)."
    },
    {
      nomor: "07",
      judul: "Proses Penempatan",
      deskripsi:
        "Kenali tahapan lanjutan, persiapan keberangkatan, dan informasi sebelum bekerja di Korea Selatan."
    }
  ];

  const tahapan = [
    {
      nomor: "01",
      judul: "EPS-TOPIK dan Skill Test",
      keterangan: "Mengikuti ujian bahasa Korea dan tahapan keterampilan."
    },
    {
      nomor: "02",
      judul: "Psikotest",
      keterangan: "Mengikuti pemeriksaan psikologi sesuai ketentuan penyelenggara."
    },
    {
      nomor: "03",
      judul: "MCU I dan Kelengkapan Dokumen",
      keterangan: "Menjalani pemeriksaan kesehatan dan melengkapi berkas yang diperlukan."
    },
    {
      nomor: "04",
      judul: "Sending Data",
      keterangan: "Data calon pekerja dikirimkan kepada HRD Korea."
    },
    {
      nomor: "05",
      judul: "Roster dan Seleksi Perusahaan",
      keterangan: "Menunggu proses pemilihan oleh perusahaan di Korea."
    },
    {
      nomor: "06",
      judul: "SLC dan Proses Selanjutnya",
      keterangan: "Melanjutkan proses setelah mendapatkan kontrak kerja."
    }
  ];

  const faq = [
    {
      tanya: "Apakah lulus EPS-TOPIK pasti berangkat ke Korea?",
      jawab:
        "Tidak. Kelulusan EPS-TOPIK merupakan salah satu tahapan seleksi dan tidak menjamin penempatan kerja."
    },
    {
      tanya: "Apa itu Psikotest?",
      jawab:
        "Psikotest merupakan pemeriksaan psikologi yang menjadi salah satu tahapan dalam proses CPMI Korea. Berdasarkan alur yang digunakan dalam panduan ini, Psikotest dilakukan sebelum sending data. Peserta perlu mengikuti jadwal dan ketentuan resmi penyelenggara."
    },
    {
      tanya: "Apakah Psikotest dilakukan sebelum sending data?",
      jawab:
        "Ya, sesuai informasi tahapan terbaru yang menjadi acuan halaman ini, Psikotest perlu diselesaikan sebelum proses sending data."
    },
    {
      tanya: "Apa itu SLC?",
      jawab:
        "SLC atau Standard Labor Contract merupakan istilah yang digunakan dalam proses kontrak kerja. Ikuti informasi resmi mengenai tahapan dan status masing-masing peserta."
    },
    {
      tanya: "Di mana mendapatkan informasi resmi?",
      jawab:
        "Pantau pengumuman KP2MI, BP3MI, HRD Korea, dan kanal resmi program G-to-G Korea."
    }
  ];

  return (
    <main className="min-h-screen bg-[#fffdf7] text-stone-800">
      <header className="sticky top-0 z-30 border-b border-yellow-100 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold tracking-tight text-stone-900">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>

          <a
            href="/"
            className="interactive-button rounded-full border border-yellow-300 bg-yellow-50 px-5 py-2 text-sm font-semibold text-yellow-800 hover:bg-yellow-100"
          >
            ← Beranda
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-300 via-amber-200 to-yellow-100 px-6 py-20 text-stone-900">
        <div className="hero-decoration pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/30 blur-2xl" />
        <div className="hero-decoration-delayed pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl animate-fade-up">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-yellow-900">
            Pusat Informasi CPMI
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Panduan Calon Pekerja Migran Indonesia ke Korea
          </h2>

          <p className="mt-6 max-w-2xl leading-7 text-stone-700">
            Temukan informasi seputar program G-to-G Korea, tahapan seleksi,
            Psikotest, pemeriksaan kesehatan, SLC, hingga proses penempatan.
          </p>

          <a
            href="#tahapan"
            className="interactive-button mt-8 inline-flex rounded-full bg-stone-900 px-7 py-3 font-bold text-white hover:bg-stone-800"
          >
            Lihat Alur Tahapan ↓
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
          Panduan dan Informasi
        </p>

        <h2 className="mb-10 mt-2 text-3xl font-bold text-stone-900">
          Tahapan dan Persiapan CPMI
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {informasi.map((item) => (
            <article
              key={item.nomor}
              className="interactive-card rounded-2xl border border-yellow-100 bg-white p-7 shadow-sm hover:border-yellow-400"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 font-bold text-yellow-800">
                {item.nomor}
              </div>

              <h3 className="mt-5 text-xl font-bold text-stone-900">
                {item.judul}
              </h3>

              <p className="mt-3 leading-7 text-stone-600">
                {item.deskripsi}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="tahapan"
        className="scroll-mt-24 border-y border-yellow-100 bg-yellow-50/70 px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            Alur Proses
          </p>

          <h2 className="mt-2 text-3xl font-bold text-stone-900">
            Tahapan Menuju Penempatan Korea
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-stone-600">
            Gambaran urutan proses CPMI, termasuk tahapan Psikotest sebelum
            pengiriman data ke HRD Korea.
          </p>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {tahapan.map((item) => (
              <article
                key={item.nomor}
                className="interactive-card flex gap-4 rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 font-bold text-stone-900">
                  {item.nomor}
                </div>

                <div>
                  <h3 className="font-bold text-stone-900">
                    {item.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.keterangan}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-yellow-300 bg-yellow-100 p-5">
            <p className="font-bold text-yellow-900">
              Perhatian: Tahapan Psikotest
            </p>
            <p className="mt-2 text-sm leading-7 text-stone-700">
              Pastikan mengikuti jadwal dan mekanisme Psikotest sesuai
              pengumuman resmi. Perhatikan juga ketentuan hasil pemeriksaan
              sebelum melanjutkan proses sending data.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            FAQ
          </p>

          <h2 className="mb-8 mt-2 text-3xl font-bold text-stone-900">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="space-y-5">
            {faq.map((item, index) => (
              <article
                key={index}
                className="interactive-card rounded-2xl border border-yellow-100 bg-white p-6 shadow-sm hover:border-yellow-300"
              >
                <h3 className="font-bold text-stone-900">
                  {item.tanya}
                </h3>

                <p className="mt-3 leading-7 text-stone-600">
                  {item.jawab}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-100 to-amber-50 p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-800">
            Informasi Penting
          </p>

          <h3 className="mt-3 text-2xl font-bold text-stone-900">
            Selalu Perhatikan Pengumuman Resmi
          </h3>

          <p className="mt-3 leading-7 text-stone-700">
            Informasi di halaman ini merupakan panduan umum. Persyaratan,
            jadwal, hasil pemeriksaan, dan prosedur dapat berubah sesuai
            ketentuan resmi. Selalu periksa pengumuman instansi penyelenggara
            sebelum mengikuti setiap tahapan.
          </p>
        </div>
      </section>

      <footer className="border-t border-yellow-200 bg-yellow-100 px-6 py-8 text-center text-sm text-stone-700">
        © 2027 GAPJAGI CONNECT. Informasi CPMI Korea.
      </footer>
    </main>
  );
}
