
"use client";

import { useState } from "react";

const modules = [
  {
    number: "01",
    title: "Simulasi Ujian",
    description: "Latihan membaca dan mendengarkan dengan batas waktu dan penilaian otomatis.",
    icon: "📝",
    target: "simulasi",
  },
  {
    number: "02",
    title: "Tata Bahasa Korea",
    description: "Pelajari pola kalimat dan tata bahasa penting untuk EPS-TOPIK.",
    icon: "📚",
    target: "grammar",
  },
  {
    number: "03",
    title: "Latihan Membaca",
    description: "Latihan memahami kalimat, pengumuman, dan teks bahasa Korea.",
    icon: "📖",
    target: "reading",
  },
  {
    number: "04",
    title: "Latihan Mendengarkan",
    description: "Berlatih memahami percakapan bahasa Korea melalui audio.",
    icon: "🎧",
    target: "listening",
  },
];

export default function EpsTopikPage() {
  const [active, setActive] = useState("simulasi");

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <a href="/" className="text-xl font-extrabold tracking-wide">
          GAPJAGI <span className="text-[#c49a45]">CONNECT</span>
        </a>
        <a href="/" className="text-sm font-semibold hover:text-[#c49a45]">
          ← Kembali
        </a>
      </header>

      <section className="bg-[#17243a] px-6 py-16 text-white md:px-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#d7b66c]">
            EPS-TOPIK Learning Center
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            Persiapkan Langkahmu Menuju Korea Selatan.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-gray-300">
            Pusat latihan bahasa Korea untuk membantu kamu mempersiapkan diri
            menghadapi EPS-TOPIK dengan lebih terarah.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-12">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-[#b18a3c]">
            Learning Center
          </p>
          <h2 className="mt-2 text-3xl font-extrabold">
            Pilih Menu Belajar
          </h2>
          <p className="mt-3 text-gray-600">
            Pilih materi yang ingin kamu pelajari dan latih kemampuanmu.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {modules.map((item) => (
            <button
              key={item.number}
              onClick={() => setActive(item.target)}
              className={`rounded-2xl border p-6 text-left transition hover:-translate-y-1 hover:shadow-lg ${
                active === item.target
                  ? "border-[#c49a45] bg-white shadow-md"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-sm font-bold text-[#b18a3c]">
                  {item.number}
                </span>
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                {item.description}
              </p>
              <p className="mt-5 text-sm font-bold text-[#b18a3c]">
                Pilih Materi →
              </p>
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-[#b18a3c]">
            Ruang Belajar
          </p>

          {active === "simulasi" && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold">Simulasi Ujian EPS-TOPIK</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Ruang latihan untuk mengerjakan soal membaca dan mendengarkan,
                dilengkapi timer dan hasil penilaian.
              </p>
              <div className="mt-6 rounded-xl bg-[#f7f5ef] p-5">
                <p className="font-bold">Rencana simulasi</p>
                <p className="mt-2 text-sm text-gray-600">
                  20 soal membaca + 20 soal mendengarkan. Jumlah dan waktu
                  latihan dapat disesuaikan.
                </p>
                <span className="mt-4 inline-block rounded-full bg-[#17243a] px-4 py-2 text-xs font-bold text-white">
                  Segera dikembangkan
                </span>
              </div>
            </>
          )}

          {active === "grammar" && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold">Tata Bahasa Korea</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Materi pola kalimat, partikel, perubahan kata kerja, dan
                ungkapan dasar bahasa Korea.
              </p>
              <div className="mt-6 rounded-xl bg-[#f7f5ef] p-5">
                <p className="font-bold">Contoh materi</p>
                <p className="mt-2 text-lg font-bold">은 / 는</p>
                <p className="text-sm text-gray-600">
                  Partikel penanda topik dalam kalimat bahasa Korea.
                </p>
              </div>
            </>
          )}

          {active === "reading" && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold">Latihan Membaca (읽기)</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Latihan memahami kosakata dalam konteks, kalimat, petunjuk,
                pengumuman, dan bacaan pendek.
              </p>
              <div className="mt-6 rounded-xl bg-[#f7f5ef] p-5">
                <p className="font-bold">Contoh kalimat</p>
                <p className="mt-2 text-lg font-bold">오늘은 날씨가 좋습니다.</p>
                <p className="text-sm text-gray-600">
                  Artinya: Hari ini cuacanya bagus.
                </p>
              </div>
            </>
          )}

          {active === "listening" && (
            <>
              <h2 className="mt-3 text-2xl font-extrabold">Latihan Mendengarkan (듣기)</h2>
              <p className="mt-3 leading-7 text-gray-600">
                Latihan memahami percakapan dan kalimat bahasa Korea melalui
                audio.
              </p>
              <div className="mt-6 rounded-xl bg-[#f7f5ef] p-5">
                <p className="font-bold">Contoh audio</p>
                <p className="mt-2 text-lg font-bold">안녕하세요.</p>
                <button
                  onClick={() => {
                    if (typeof window !== "undefined" && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                      const utterance = new SpeechSynthesisUtterance("안녕하세요");
                      utterance.lang = "ko-KR";
                      window.speechSynthesis.speak(utterance);
                    }
                  }}
                  className="mt-4 rounded-full bg-[#17243a] px-5 py-3 text-sm font-bold text-white"
                >
                  ▶ Dengarkan Audio
                </button>
                <p className="mt-3 text-xs text-gray-500">
                  Audio contoh menggunakan suara bahasa Korea pada perangkat.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 rounded-2xl bg-[#17243a] p-7 text-white">
          <h2 className="text-xl font-bold">Progress Belajar</h2>
          <p className="mt-3 text-sm leading-6 text-gray-300">
            Hasil latihan, riwayat simulasi, dan perkembangan belajar akan
            ditambahkan pada tahap berikutnya.
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 GAPJAGI CONNECT. Pusat Informasi dan Pembelajaran Korea.
      </footer>
    </main>
  );
}
