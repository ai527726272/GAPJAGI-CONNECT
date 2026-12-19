"use client";

import { useEffect, useState } from "react";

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
    category: "Budaya Korea",
    number: "1"
  },
  {
    title: "Kosakata Gambar TB 2024",
    subtitle: "Materi kosakata bahasa Korea bergambar.",
    fileId: "1ZlBI9BVwX9GldpXfeaFK_3j-esq5ZyU6",
    category: "Kosakata",
    number: "2"
  },
  {
    title: "한국 문화 100선",
    subtitle: "100 pilihan materi budaya Korea untuk pelajar asing.",
    fileId: "1cFbsp_bMKyWv4MsEsemA4IMqw-wK2gsI",
    category: "Budaya Korea",
    number: "3"
  },
  {
    title: "정월대보름",
    subtitle: "Materi tentang perayaan Jeongwol Daeboreum.",
    fileId: "1MnHizzGcbrfuhmsNxLlfRImeVGR-IBLu",
        category: "Tradisi Korea",
    number: "4"
  },
  {
    title: "Textbook Bahasa Korea 1",
    subtitle: "Buku standar bahasa Korea EPS-TOPIK jilid pertama.",
    fileId: "1uz0iPTsY7ymCK_5oTb5EhwUrb8y9PSXA",
    category: "Bahasa Korea",
    number: "5"
  },
  {
    title: "Textbook Bahasa Korea 2",
    subtitle: "Buku standar bahasa Korea EPS-TOPIK jilid kedua.",
    fileId: "1lOyIbHlw-Y0Dy5G_GlyavPM2XXkGnUPt",
    category: "Bahasa Korea",
    number: "6"
  }
];

const categories = [
  "Semua",
  "Bahasa Korea",
  "Budaya Korea",
  "Kosakata",
  "Tradisi Korea",
  "Kehidupan di Korea"
];

export default function BelajarKoreaPage() {
  const [selected, setSelected] = useState(vowels[0]);
  const [category, setCategory] = useState("vowels");
  const [materialCategory, setMaterialCategory] = useState("Semua");
  const [searchMaterial, setSearchMaterial] = useState("");
const [favorites, setFavorites] = useState<string[]>([]);
const [favoritesLoaded, setFavoritesLoaded] = useState(false);
const [showFavorites, setShowFavorites] = useState(false);

useEffect(() => {
  const saved = localStorage.getItem("gapjagi-favorites");

  if (saved) {
    setFavorites(JSON.parse(saved));
  }

  setFavoritesLoaded(true);
}, []);

useEffect(() => {
  if (favoritesLoaded) {
    localStorage.setItem("gapjagi-favorites", JSON.stringify(favorites));
  }
}, [favorites, favoritesLoaded]);

const toggleFavorite = (fileId: string) => {
  setFavorites((current) =>
    current.includes(fileId)
      ? current.filter((id) => id !== fileId)
      : [...current, fileId]
  );
};
  const letters = category === "vowels" ? vowels : consonants;

  const filteredMaterials = materials.filter((item) => {
  const matchesCategory =
    materialCategory === "Semua" ||
    item.category === materialCategory;

  const matchesSearch =
    item.title.toLowerCase().includes(searchMaterial.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(searchMaterial.toLowerCase());

  const matchesFavorite =
    !showFavorites || favorites.includes(item.fileId);

  return matchesCategory && matchesSearch && matchesFavorite;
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
    <main className="min-h-screen bg-[#f6f5f1] text-[#17243a]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-xl font-bold tracking-tight">
            GAPJAGI <span className="text-yellow-600">CONNECT</span>
          </h1>
          <a href="/" className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold">
            Beranda
          </a>
        </div>
      </header>

      <section className="bg-[#17243a] px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
            Korean Learning Center
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Belajar Hangul (한글)
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-gray-300">
            Pelajari bahasa dan budaya Korea melalui materi interaktif
            serta koleksi dokumen pembelajaran.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">Pilih Materi</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="#hangul" className="rounded-full bg-[#17243a] px-5 py-3 text-sm font-semibold text-white">
            Hangul
          </a>
          <a href="#kosakata" className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold">
            Kosakata
          </a>
          <a href="#textbook" className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold">
            Perpustakaan Digital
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
                category === "vowels" ? "bg-[#17243a] text-white" : "border border-gray-300 bg-white"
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
                category === "consonants" ? "bg-[#17243a] text-white" : "border border-gray-300 bg-white"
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
                <span className="block text-4xl font-bold">{item.letter}</span>
                <span className="mt-2 block text-sm text-gray-500">{item.sound}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-700">
              Huruf yang dipilih
            </p>
            <p className="mt-4 text-8xl font-bold">{selected.letter}</p>
            <h3 className="mt-4 text-2xl font-bold">{selected.name}</h3>
            <p className="mt-2 text-lg text-gray-600">Cara baca: {selected.sound}</p>
            <button
              onClick={() => speakLetter(selected.letter)}
              className="mt-6 rounded-full bg-[#17243a] px-7 py-3 font-semibold text-white"
            >
              🔊 Dengarkan Suara
            </button>
          </div>
        </div>

        <div id="kosakata" className="mt-16 rounded-2xl bg-[#e9e5d9] p-7">
          <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
            Vocabulary
          </p>
          <h2 className="mt-2 text-2xl font-bold">Kosakata Korea</h2>
          <p className="mt-3 text-gray-700">
            Pelajari kosakata Korea beserta artinya.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {vocabulary.map((item, index) => (
              <div key={index} className="rounded-xl bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-yellow-700">{item.category}</p>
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

        <div id="textbook" className="mt-16">
          <div className="rounded-3xl bg-[#17243a] p-8 text-white md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-400">
              GAPJAGI Digital Library
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Perpustakaan Digital
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-gray-300">
              Pusat koleksi materi bahasa, budaya, dan kehidupan di Korea.
              Temukan dokumen pembelajaran dalam satu tempat.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-3xl font-bold">{materials.length}</p>
                <p className="mt-1 text-sm text-gray-300">Total Materi</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-3xl font-bold">PDF</p>
                <p className="mt-1 text-sm text-gray-300">Format Dokumen</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-3xl font-bold">{categories.length - 1}</p>
                <p className="mt-1 text-sm text-gray-300">Kategori</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-3xl font-bold">24/7</p>
                <p className="mt-1 text-sm text-gray-300">Akses Materi</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
                Koleksi Pembelajaran
              </p>
              <h2 className="mt-2 text-2xl font-bold">Jelajahi Materi</h2>
              <p className="mt-2 text-sm text-gray-500">
                Pilih dokumen yang ingin kamu pelajari.
              </p>
            </div>
            <p className="text-sm font-semibold text-gray-500">
              Menampilkan {filteredMaterials.length} dari {materials.length} materi
            </p>
          </div>

          <div className="mt-6">
            <input
              type="text"
              value={searchMaterial}
              onChange={(e) => setSearchMaterial(e.target.value)}
              placeholder="Cari judul materi..."
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-sm outline-none transition focus:border-yellow-600"
            />
          </div>
<div className="mb-5 flex flex-wrap gap-2">
  <button
    onClick={() => setShowFavorites(false)}
    className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
      !showFavorites
        ? "bg-[#17243a] text-white"
        : "border border-gray-200 bg-white text-[#17243a]"
    }`}
  >
    Semua Materi
  </button>

  <button
    onClick={() => setShowFavorites(true)}
    className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
      showFavorites
        ? "bg-yellow-600 text-white"
        : "border border-gray-200 bg-white text-[#17243a]"
    }`}
  >
    ★ Favorit ({favorites.length})
  </button>
</div>
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setMaterialCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  materialCategory === item
                    ? "bg-[#17243a] text-white"
                    : "border border-gray-200 bg-white text-[#17243a] hover:border-yellow-600"
                }`}
              >
                {item}
                {item !== "Semua" && (
                  <span className="ml-2 opacity-70">
                    {materials.filter((m) => m.category === item).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {filteredMaterials.map((item) => (
              <article
                key={item.fileId}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-yellow-500 hover:shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-gray-100 bg-[#faf9f6] px-6 py-5">
                  <span className="text-sm font-bold tracking-widest text-yellow-700">
                    DOCUMENT {item.number}
                  </span>
                  <span className="rounded-lg bg-[#17243a] px-3 py-1.5 text-xs font-bold text-white">
                    PDF
                  </span>
                  <button
  onClick={() => toggleFavorite(item.fileId)}
  className={`rounded-full px-4 py-2 text-sm font-semibold ${
    favorites.includes(item.fileId)
      ? "bg-yellow-100 text-yellow-800"
      : "border border-gray-200 bg-white text-gray-600"
  }`}
>
  {favorites.includes(item.fileId) ? "★ Favorit" : "☆ Favorit"}
</button>
                </div>

                <div className="p-6">
                  <span className="rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-bold text-yellow-800">
                    {item.category}
                  </span>

                  <h3 className="mt-5 text-xl font-bold leading-snug text-[#17243a]">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                    {item.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
  href={`/materi/${item.number}`}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#17243a",
    color: "#ffffff",
    padding: "12px 22px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: 700,
    textDecoration: "none"
  }}
>
  Buka Materi ↗
</a>
                    <a
                      href={`https://drive.google.com/uc?export=download&id=${item.fileId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#17243a] hover:border-yellow-600"
                    >
                      ↓ Unduh PDF
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredMaterials.length === 0 && (
            <div className="mt-7 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <p className="text-lg font-bold">Materi tidak ditemukan</p>
              <p className="mt-2 text-sm text-gray-500">
                Coba gunakan kata kunci atau kategori lain.
              </p>
              <button
                onClick={() => {
                  setSearchMaterial("");
                  setMaterialCategory("Semua");
                }}
                className="mt-5 rounded-full bg-[#17243a] px-5 py-3 text-sm font-semibold text-white"
              >
                Reset Pencarian
              </button>
            </div>
          )}

          <p className="mt-7 rounded-xl bg-[#e9e5d9] p-5 text-sm leading-6 text-gray-600">
            Catatan: Seluruh dokumen mengikuti pengaturan akses Google Drive.
            Pastikan file dapat diakses oleh siapa saja yang memiliki tautan.
          </p>
          <div className="mt-12">
  <div className="mb-6">
    <p className="text-sm font-bold uppercase tracking-widest text-yellow-700">
      EPS-TOPIK Learning
    </p>
    <h2 className="mt-2 text-2xl font-bold">
      Textbook Bahasa Korea
    </h2>
    <p className="mt-2 text-sm text-gray-500">
      Koleksi buku standar bahasa Korea untuk persiapan EPS-TOPIK.
    </p>
  </div>

  <div className="grid gap-5 sm:grid-cols-2">
    {[
      {
        title: "Bahasa Korea 1",
        subtitle: "Buku standar EPS-TOPIK jilid pertama.",
        volume: "JILID 01",
        color: "bg-rose-50 text-rose-700"
      },
      {
        title: "Bahasa Korea 2",
        subtitle: "Buku standar EPS-TOPIK jilid kedua.",
        volume: "JILID 02",
        color: "bg-blue-50 text-blue-700"
      }
    ].map((book) => (
      <article
        key={book.volume}
        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className={`rounded-xl p-8 text-center ${book.color}`}>
          <p className="text-sm font-bold tracking-widest">
            BUKU STANDAR EPS-TOPIK
          </p>
          <h3 className="mt-4 text-4xl font-bold">
            한국어
          </h3>
          <p className="mt-2 text-lg font-semibold">
            {book.title}
          </p>
          <p className="mt-4 text-xs font-bold">
            {book.volume}
          </p>
        </div>

        <h3 className="mt-5 text-xl font-bold">
          {book.title}
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          {book.subtitle}
        </p>

        <a
          href="https://eps.hrdkorea.or.kr/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex rounded-full bg-[#17243a] px-6 py-3 text-sm font-semibold text-white"
        >
          Buka E-Book HRD Korea ↗
        </a>
      </article>
    ))}
  </div>
</div>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-8 text-center text-sm text-gray-300">
        © 2026 GAPJAGI CONNECT. Belajar dan berkembang bersama.
      </footer>
    </main>
  );
}
