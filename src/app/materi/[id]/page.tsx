
"use client";

import { useParams, useRouter } from "next/navigation";

const materials: Record<string, { title: string; fileId: string; category: string }> = {
  "1": {
    title: "Rangkuman Budaya Korea",
    fileId: "1SsnZMD2h18rv0WMlTv-6Qz9SsNajAfOU",
    category: "Budaya Korea"
  },
  "2": {
    title: "Kosakata Gambar TB 2024",
    fileId: "1ZlBI9BVwX9GldpXfeaFK_3j-esq5ZyU6",
    category: "Kosakata"
  },
  "3": {
    title: "한국 문화 100선",
    fileId: "1cFbsp_bMKyWv4MsEsemA4IMqw-wK2gsI",
    category: "Budaya Korea"
  },
      "4": {
      title: "정월대보름",
      fileId: "1MnHizzGcbrfuhmsNxLlfRImeVGR-IBLu",
      category: "Tradisi Korea"
    },
    "5": {
      title: "Textbook Bahasa Korea 1",
      fileId: "1uz0iPTsY7ymCK_5oTb5EhwUrb8y9PSXA",
      category: "Bahasa Korea"
    },
        "6": {
      title: "Textbook Bahasa Korea 2",
      fileId: "1lOyIbHlw-Y0Dy5G_GlyavPM2XXkGnUPt",
      category: "Bahasa Korea"
    },
    "7": {
      title: "BUKU PERSAMAAN DAN LAWAN KATA YANG BERHUBUNGAN",
      fileId: "1Qb2EQ3Lu1TXe6dl3jTcLsef4Is7B1p48",
      category: "Kosakata"
    },
    "8": {
      title: "Rangkuman Munhwa & Jongbo Bab 1-60",
      fileId: "1M2U_N3jOH4V0KjQUpUTkNDQLd_rkcJHm",
      category: "Budaya Korea"
    }
  };

export default function MateriPage() {
  const params = useParams();
  const router = useRouter();

  const id = String(params.id);
  const material = materials[id];

  if (!material) {
    return (
      <main className="min-h-screen bg-[#f6f5f1] p-8 text-center">
        <h1 className="text-2xl font-bold">Materi tidak ditemukan</h1>
        <button
          onClick={() => router.push("/belajar-korea#textbook")}
          className="mt-6 rounded-full bg-[#17243a] px-6 py-3 font-semibold text-white"
        >
          Kembali ke Perpustakaan
        </button>
      </main>
    );
  }

  const previewUrl = `https://drive.google.com/file/d/${material.fileId}/preview`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${material.fileId}`;

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <h1 className="text-lg font-bold">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>

          <button
            onClick={() => router.push("/belajar-korea#textbook")}
            className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold"
          >
            ← Kembali
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
          Digital Library / {material.category}
        </p>

        <h2 className="mt-3 text-2xl font-bold md:text-3xl">
          {material.title}
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              backgroundColor: "#17243a",
              color: "#ffffff",
              padding: "12px 22px",
              borderRadius: "999px",
              fontWeight: 700,
              textDecoration: "none"
            }}
          >
            ↓ Unduh PDF
          </a>
        </div>

        <div className="mt-7 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <span className="text-sm font-bold">PDF READER</span>
            <span className="text-xs text-gray-500">GAPJAGI CONNECT</span>
          </div>

          <iframe
            src={previewUrl}
            title={material.title}
            className="h-[75vh] min-h-[500px] w-full"
            allow="autoplay"
          />
        </div>

        <p className="mt-5 text-center text-sm text-gray-500">
          Jika dokumen tidak muncul, pastikan akses Google Drive
          telah diatur menjadi siapa saja yang memiliki link.
        </p>
      </section>

      <footer className="bg-[#17243a] px-5 py-6 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT
      </footer>
    </main>
  );
}
