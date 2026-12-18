
"use client";

import { useState } from "react";

const vowels = [
  { letter: "ㅏ", sound: "a", name: "A" },
  { letter: "ㅑ", sound: "ya", name: "Ya" },
  { letter: "ㅓ", sound: "eo", name: "Eo" },
  { letter: "ㅕ", sound: "yeo", name: "Yeo" },
  { letter: "ㅗ", sound: "o", name: "O" },
  { letter: "ㅛ", sound: "yo", name: "Yo" },
  { letter: "ㅜ", sound: "u", name: "U" },
  { letter: "ㅠ", sound: "yu", name: "Yu" },
  { letter: "ㅡ", sound: "eu", name: "Eu" },
  { letter: "ㅣ", sound: "i", name: "I" }
];

const consonants = [
  { letter: "ㄱ", sound: "g/k", name: "Giyeok" },
  { letter: "ㄴ", sound: "n", name: "Nieun" },
  { letter: "ㄷ", sound: "d/t", name: "Digeut" },
  { letter: "ㄹ", sound: "r/l", name: "Rieul" },
  { letter: "ㅁ", sound: "m", name: "Mieum" },
  { letter: "ㅂ", sound: "b/p", name: "Bieup" },
  { letter: "ㅅ", sound: "s", name: "Siot" },
  { letter: "ㅇ", sound: "ng / diam", name: "Ieung" },
  { letter: "ㅈ", sound: "j", name: "Jieut" },
  { letter: "ㅊ", sound: "ch", name: "Chieut" },
  { letter: "ㅋ", sound: "k", name: "Kieuk" },
  { letter: "ㅌ", sound: "t", name: "Tieut" },
  { letter: "ㅍ", sound: "p", name: "Pieup" },
  { letter: "ㅎ", sound: "h", name: "Hieut" }
];

const vocabulary = [
  { korean: "안녕하세요", meaning: "Halo", category: "Salam" },
  { korean: "감사합니다", meaning: "Terima kasih", category: "Salam" },
  { korean: "안녕히 가세요", meaning: "Selamat jalan", category: "Salam" },
  { korean: "네", meaning: "Ya", category: "Dasar" },
  { korean: "아니요", meaning: "Tidak", category: "Dasar" },
  { korean: "하나", meaning: "Satu", category: "Angka" },
  { korean: "둘", meaning: "Dua", category: "Angka" },
  { korean: "셋", meaning: "Tiga", category: "Angka" },
  { korean: "물", meaning: "Air", category: "Makanan" },
  { korean: "밥", meaning: "Nasi", category: "Makanan" },
  { korean: "회사", meaning: "Perusahaan", category: "Pekerjaan" },
  { korean: "일하다", meaning: "Bekerja", category: "Pekerjaan" }
];

const materials = [
  {
    title: "Rangkuman Budaya Korea",
    subtitle: "Ringkasan materi kebudayaan Korea.",
    fileId: "1SsnZMD2h18rv0WMlTv-6Qz9SsNajAfOU",
    type: "PDF",
    category: "Budaya Korea"
  },
  {
    title: "Kosakata Gambar TB 2024",
    subtitle: "Materi kosakata bahasa Korea bergambar.",
    fileId: "1ZlBI9BVwX9GldpXfeaFK_3j-esq5ZyU6",
    type: "PDF",
    category: "Kosakata"
  },
  {
    title: "한국 문화 100선",
    subtitle: "100 pilihan materi budaya Korea untuk pelajar asing.",
    fileId: "1cFbsp_bMKyWv4MsEsemA4IMqw-wK2gsI",
    type: "PDF",
    category: "Budaya Korea"
  },
  {
    title: "정월대보름",
    subtitle: "Materi tentang perayaan Jeongwol Daeboreum.",
    fileId: "1MnHizzGcbrfuhmsNxLlfRImeVGR-IBLu",
    type: "PDF",
    category: "Tradisi Korea"
  }
];

export default function BelajarKoreaPage() {
  const [selected, setSelected] = useState(vowels[0]);
  const [category, setCategory] = useState("vowels");
const [materialCategory, setMaterialCategory] = useState("Semua");
const [searchMaterial, setSearchMaterial] = useState("");
  const letters = category === "vowels" ? vowels : consonants;

const filteredMaterials = materials.filter((item) => {
  const matchesCategory =
    materialCategory === "Semua" ||
    item.category === materialCategory;

  const matchesSearch =
    item.title.toLowerCase().includes(searchMaterial.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(searchMaterial.toLowerCase());

  return matchesCategory && matchesSearch;
});

  const speakLetter = (letter: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Browser tidak mendukung fitur suara.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = "ko-KR";
    utterance.rate = 0.8;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>
          <a
            href="/"
            className="rounded-full border border-gray-300 px-4 py-2 text-sm"
          >
            Beranda
          </a>
        </div>
      </header>

      <section className="bg-[#17243a] px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold uppercase tracking-widest text-yellow-400">
            Korean Learning Center
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Belajar Hangul (한글)
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-gray-300">
            Kenali huruf Korea dari dasar. Pelajari vokal dan konsonan
            melalui materi interaktif untuk pemula.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">Pilih Materi</h2>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#hangul"
            className="rounded-full bg-[#17243a] px-5 py-3 text-sm font-semibold text-white"
          >
            Hangul
          </a>
          <a
            href="#kosakata"
            className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold"
          >
            Kosakata
          </a>
          <a
            href="#textbook"
            className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold"
          >
            Pusat Materi
          </a>
        </div>

        <div id="hangul" className="mt-12">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            Materi Dasar
          </p>
          <h2 className="mt-2 text-3xl font-bold">Kenali Huruf Hangul</h2>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => {
                setCategory("vowels");
                setSelected(vowels[0]);
              }}
              className={`rounded-full px-6 py-3 font-semibold ${
                category === "vowels"
                  ? "bg-[#17243a] text-white"
                  : "border border-gray-300 bg-white"
              }`}
            >
              Huruf Vokal
            </button>

            <button
              onClick={() => {
                setCategory("consonants");
                setSelected(consonants[0]);
              }}
              className={`rounded-full px-6 py-3 font-semibold ${
                category === "consonants"
                  ? "bg-[#17243a] text-white"
                  : "border border-gray-300 bg-white"
              }`}
            >
              Huruf Konsonan
            </button>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7">
            {letters.map((item) => (
              <button
                key={item.letter}
                onClick={() => setSelected(item)}
                className={`rounded-2xl border p-5 text-center transition ${
                  selected.letter === item.letter
                    ? "border-yellow-600 bg-yellow-50"
                    : "border-gray-200 bg-white hover:border-yellow-500"
                }`}
              >
                <span className="block text-4xl font-bold">
                  {item.letter}
                </span>
                <span className="mt-2 block text-sm text-gray-500">
                  {item.sound}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-700">
              Huruf yang dipilih
            </p>
            <p className="mt-4 text-8xl font-bold text-[#17243a]">
              {selected.letter}
            </p>
            <h3 className="mt-4 text-2xl font-bold">{selected.name}</h3>
            <p className="mt-2 text-lg text-gray-600">
              Cara baca: {selected.sound}
            </p>
            <button
              onClick={() => speakLetter(selected.letter)}
              className="mt-6 rounded-full bg-[#17243a] px-7 py-3 font-semibold text-white"
            >
              🔊 Dengarkan Suara
            </button>
          </div>
        </div>

        <div id="kosakata" className="mt-16 rounded-2xl bg-[#e9e5d9] p-7">
          <h2 className="text-2xl font-bold">Kosakata Korea</h2>
          <p className="mt-3 text-gray-700">
            Pelajari kosakata Korea beserta artinya.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {vocabulary.map((item, index) => (
              <div key={index} className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-yellow-700">
                  {item.category}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{item.korean}</h3>
                <p className="mt-2 text-gray-600">{item.meaning}</p>
                <button
                  onClick={() => speakLetter(item.korean)}
                  className="mt-4 rounded-full bg-[#17243a] px-5 py-2 text-sm font-semibold text-white"
                >
                  🔊 Dengarkan
                </button>
              </div>
            ))}
          </div>
        </div>

        <div id="textbook" className="mt-16 rounded-2xl bg-white p-7 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            EPS-TOPIK Learning Center
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#17243a]">
            Pusat Materi & Unduhan
          </h2>

          <p className="mt-3 leading-7 text-gray-600">
            Kumpulan materi pembelajaran bahasa dan budaya Korea.
            Pilih materi untuk membuka atau mengunduh dokumen PDF.
          </p>

<input
  type="text"
  value={searchMaterial}
  onChange={(e) => setSearchMaterial(e.target.value)}
  placeholder="Cari materi Korea..."
  className="mt-6 w-full rounded-xl border border-gray-300 bg-white px-5 py-4 text-sm outline-none focus:border-yellow-600"
/>

<div className="mt-5 flex flex-wrap gap-2">
  {["Semua", "Budaya Korea", "Kosakata", "Tradisi Korea"].map((item) => (
    <button
      key={item}
      onClick={() => setMaterialCategory(item)}
      className={`rounded-full px-4 py-2 text-sm font-semibold ${
        materialCategory === item
          ? "bg-[#17243a] text-white"
          : "border border-gray-300 bg-white text-[#17243a]"
      }`}
    >
      {item}
    </button>
  ))}
</div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {filteredMaterials.map((item) => (
              <div
                key={item.fileId}
                className="rounded-2xl border border-gray-200 bg-[#f7f5ef] p-6 transition hover:border-yellow-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">
                      {item.category}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-[#17243a]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-lg bg-[#17243a] px-3 py-2 text-xs font-bold text-white">
                    {item.type}
                  </span>
                </div>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-600">
                  {item.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  
<a
  href={`https://drive.google.com/file/d/${item.fileId}/view`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#17243a] px-5 py-3 text-sm font-semibold"
  style={{ color: "#ffffff" }}
>
  Buka Materi
</a>


                  <a
                    href={`https://drive.google.com/uc?export=download&id=${item.fileId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-gray-300 bg-white px-5 py-3 text-center text-sm font-semibold text-[#17243a]"
                  >
                    Unduh PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
{filteredMaterials.length === 0 && (
  <p className="mt-6 rounded-xl bg-[#f7f5ef] p-6 text-center text-gray-500">
    Materi tidak ditemukan. Coba kata kunci lain.
  </p>
)}
          <p className="mt-6 text-sm leading-6 text-gray-500">
            Catatan: Akses dokumen mengikuti pengaturan berbagi Google Drive.
            Pastikan file dapat diakses oleh siapa saja yang memiliki link.
          </p>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-7 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Belajar dan berkembang bersama.
      </footer>
    </main>
  );
}
