
export default function InformasiCPMIPage() {
  const informasi = [
    {
      nomor: "01",
      judul: "Alur Proses G-to-G Korea",
      deskripsi: "Mengenal tahapan proses penempatan pekerja ke Korea Selatan."
    },
    {
      nomor: "02",
      judul: "Persyaratan CPMI",
      deskripsi: "Informasi persyaratan administrasi dan dokumen calon pekerja."
    },
    {
      nomor: "03",
      judul: "Informasi SLC",
      deskripsi: "Informasi terkait Standard Labor Contract."
    },
    {
      nomor: "04",
      judul: "Persiapan MCU",
      deskripsi: "Panduan umum mempersiapkan pemeriksaan kesehatan."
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
          CPMI INFORMATION CENTER
        </p>
        <h2 className="mt-4 text-4xl font-bold">
          Informasi CPMI Korea
        </h2>
        <p className="mt-5 max-w-xl text-gray-300">
          Pusat informasi dan panduan bagi calon pekerja migran
          Indonesia yang ingin bekerja di Korea Selatan melalui
          program resmi G-to-G.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold">
          Pusat Informasi
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          {informasi.map((item) => (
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
