
"use client";

import { useEffect, useState } from "react";
import { examPacks, type Question } from "./data/packs";

type View =
  | "dashboard"
  | "simulation"
  | "grammar"
  | "reading"
  | "listening"
  | "progress";

type Mode = "reading" | "listening";

type Result = {
  date: string;
  pack: string;
  type: string;
  correct: number;
  total: number;
  percentage: number;
};

const grammarLessons = [
  {
    title: "은 / 는",
    subtitle: "Penanda topik",
    explanation:
      "은 digunakan setelah kata benda berakhiran konsonan, sedangkan 는 setelah vokal.",
    examples: ["저는 학생입니다.", "이것은 책입니다."],
    meaning: ["Saya adalah pelajar.", "Ini adalah buku."],
  },
  {
    title: "이 / 가",
    subtitle: "Penanda subjek",
    explanation:
      "이 digunakan setelah konsonan dan 가 setelah vokal untuk menandai subjek.",
    examples: ["날씨가 좋습니다.", "책이 있습니다."],
    meaning: ["Cuacanya bagus.", "Ada buku."],
  },
  {
    title: "을 / 를",
    subtitle: "Penanda objek",
    explanation:
      "을 digunakan setelah konsonan dan 를 setelah vokal untuk menandai objek.",
    examples: ["밥을 먹습니다.", "물을 마십니다."],
    meaning: ["Makan nasi.", "Minum air."],
  },
  {
    title: "에",
    subtitle: "Penanda tempat dan waktu",
    explanation:
      "에 dapat menunjukkan tempat tujuan, lokasi keberadaan, atau waktu.",
    examples: ["회사에 갑니다.", "7시에 일어납니다."],
    meaning: ["Pergi ke perusahaan.", "Bangun pukul 7."],
  },
  {
    title: "에서",
    subtitle: "Tempat berlangsungnya aktivitas",
    explanation:
      "에서 digunakan untuk menunjukkan tempat suatu aktivitas berlangsung.",
    examples: ["공장에서 일합니다.", "학교에서 공부합니다."],
    meaning: ["Bekerja di pabrik.", "Belajar di sekolah."],
  },
  {
    title: "고 싶어요",
    subtitle: "Menyatakan keinginan",
    explanation:
      "Digunakan untuk menyatakan sesuatu yang ingin dilakukan.",
    examples: ["한국에 가고 싶어요.", "한국어를 배우고 싶어요."],
    meaning: ["Saya ingin pergi ke Korea.", "Saya ingin belajar bahasa Korea."],
  },
];

export default function EpsTopikPage() {
  const [view, setView] = useState<View>("dashboard");
  const [selectedPack, setSelectedPack] = useState(1);
  const [mode, setMode] = useState<Mode>("reading");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(50 * 60);
  const [results, setResults] = useState<Result[]>([]);
  const [grammarIndex, setGrammarIndex] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<
    Record<string, number>
  >({});
  const [practiceFinished, setPracticeFinished] = useState(false);

  const pack = examPacks.find((item) => item.id === selectedPack) ?? examPacks[0];

  const allQuestions = [
    ...pack.reading.map((q) => ({ ...q, section: "reading" as Mode })),
    ...pack.listening.map((q) => ({ ...q, section: "listening" as Mode })),
  ];

  const question = allQuestions[current];
  const totalQuestions = allQuestions.length;

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gapjagi-eps-progress");
      if (saved) setResults(JSON.parse(saved));
    } catch {
      setResults([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("gapjagi-eps-progress", JSON.stringify(results));
    } catch {
      // Penyimpanan browser mungkin tidak tersedia.
    }
  }, [results]);

  useEffect(() => {
    const isPracticing =
      (view === "simulation" && !finished) ||
      ((view === "reading" || view === "listening") &&
        !practiceFinished);

    window.dispatchEvent(
      new CustomEvent("gapjagi:practice-mode", {
        detail: { active: isPracticing },
      })
    );

    return () => {
      window.dispatchEvent(
        new CustomEvent("gapjagi:practice-mode", {
          detail: { active: false },
        })
      );
    };
  }, [view, finished, practiceFinished]);

  useEffect(() => {
    if (view !== "simulation" || finished) return;

    const timer = setInterval(() => {
      setSeconds((previous) => {
        if (previous <= 1) {
          setFinished(true);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [view, finished]);

  function formatTime(value: number) {
    const minutes = Math.floor(value / 60);
    const remaining = value % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remaining
    ).padStart(2, "0")}`;
  }

  function speak(text: string) {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      alert("Browser ini belum mendukung audio otomatis.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  function startSimulation() {
    setAnswers({});
    setCurrent(0);
    setMode("reading");
    setSeconds(50 * 60);
    setFinished(false);
    setView("simulation");
  }

  function finishSimulation() {
    if (finished) return;

    const correct = allQuestions.filter(
      (q) => answers[`${q.section}-${q.id}`] === q.answer
    ).length;

    const result: Result = {
      date: new Date().toLocaleString("id-ID"),
      pack: pack.title,
      type: "Simulasi Ujian",
      correct,
      total: totalQuestions,
      percentage: Math.round((correct / totalQuestions) * 100),
    };

    setResults((previous) => [result, ...previous]);
    setFinished(true);
  }

  function nextQuestion() {
    if (current < totalQuestions - 1) {
      setCurrent((previous) => previous + 1);
    } else {
      finishSimulation();
    }
  }

  function startPractice(type: Mode) {
    setMode(type);
    setCurrent(0);
    setPracticeAnswers({});
    setPracticeFinished(false);
    setView(type);
  }

  const practiceQuestions =
    mode === "reading" ? pack.reading : pack.listening;

  function finishPractice() {
    if (practiceFinished) return;

    const correct = practiceQuestions.filter(
      (q) => practiceAnswers[String(q.id)] === q.answer
    ).length;

    const result: Result = {
      date: new Date().toLocaleString("id-ID"),
      pack: pack.title,
      type: mode === "reading" ? "Latihan Membaca" : "Latihan Mendengarkan",
      correct,
      total: practiceQuestions.length,
      percentage: Math.round(
        (correct / practiceQuestions.length) * 100
      ),
    };

    setResults((previous) => [result, ...previous]);
    setPracticeFinished(true);
  }

  function goHome() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setView("dashboard");
  }

  function MenuButton({
    target,
    icon,
    title,
    description,
  }: {
    target: View;
    icon: string;
    title: string;
    description: string;
  }) {
    return (
      <button
        onClick={() => setView(target)}
        className="interactive-card w-full rounded-2xl border border-yellow-100 bg-white p-5 text-left shadow-sm transition-all duration-300"
      >
        <div className="mb-3 text-3xl">{icon}</div>
        <h3 className="font-bold text-stone-800">{title}</h3>
        <p className="mt-1 text-sm text-stone-500">{description}</p>
      </button>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffdf7] text-stone-800">
      <header className="sticky top-0 z-50 border-b border-yellow-200/60 bg-white/80 px-5 py-6 text-stone-900 shadow-sm backdrop-blur-xl transition-all duration-500">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-yellow-600">
              GAPJAGI CONNECT
            </p>
            <h1 className="mt-1 text-xl font-bold">EPS-TOPIK Learning</h1>
          </div>
<a
  href="/"
  className="rounded-xl border border-yellow-300 bg-yellow-400 px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm transition-all duration-300 hover:bg-yellow-500 hover:shadow-md"
>
  Beranda
</a>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6">
        {view === "dashboard" && (
          <>
            <section className="animate-fade-up mb-6 overflow-hidden rounded-3xl border border-yellow-200 bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 p-6 text-stone-900 shadow-lg shadow-yellow-200/50">
  <p className="text-sm font-semibold text-yellow-900">
    Pusat Pembelajaran
  </p>
  <h2 className="mt-2 text-2xl font-extrabold">
    Persiapkan Ujian EPS-TOPIK
  </h2>
  <p className="mt-2 text-sm text-stone-700">
    Belajar, berlatih, dan evaluasi kemampuan bahasa Korea.
  </p>
</section>
<div className="mb-5 grid grid-cols-2 gap-3">
  <div className="interactive-card rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm">
    <p className="text-xs text-slate-500">Total latihan selesai</p>
    <p className="mt-1 text-2xl font-bold text-yellow-700">
      {results.length}
    </p>
  </div>

  <div className="interactive-card rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm">
    <p className="text-xs text-slate-500">Rata-rata nilai</p>
    <p className="mt-1 text-2xl font-bold text-yellow-700">
      {results.length
        ? Math.round(
            results.reduce((sum, item) => sum + item.percentage, 0) /
              results.length
          )
        : 0}
      %
    </p>
  </div>
</div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold">
                Pilih paket latihan
              </label>
              <select
                value={selectedPack}
                onChange={(e) => setSelectedPack(Number(e.target.value))}
                className="w-full rounded-xl border border-yellow-200 bg-white p-3 text-stone-800 shadow-sm outline-none transition-all duration-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
              >
                {examPacks.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} — {item.level}
                  </option>
                ))}
              </select>
            </div>

            <h2 className="animate-fade-up mb-4 text-xl font-extrabold tracking-tight text-stone-800">
  Menu Pembelajaran
  <span className="mt-2 block h-1 w-16 rounded-full bg-yellow-400"></span>
</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <MenuButton
                target="simulation"
                icon="📝"
                title="Simulasi Ujian"
                description="40 soal Reading dan Listening dalam 50 menit."
              />
              <MenuButton
                target="reading"
                icon="📖"
                title="Latihan Membaca"
                description="Latihan soal pemahaman bacaan."
              />
              <MenuButton
                target="listening"
                icon="🎧"
                title="Latihan Mendengarkan"
                description="Latihan memahami percakapan bahasa Korea."
              />
              <MenuButton
                target="progress"
                icon="📊"
                title="Progress Belajar"
                description="Lihat riwayat dan perkembangan nilai latihan."
              />
              <a
  href="/belajar-korea"
  className="interactive-card w-full rounded-2xl border border-yellow-100 bg-white p-5 text-left shadow-sm transition-all duration-300"
>
  <div className="mb-3 text-3xl">📂</div>
  <h3 className="font-bold text-stone-800">
    Perpustakaan Digital
  </h3>
  <p className="mt-1 text-sm text-stone-500">
    Akses rangkuman budaya, kosakata, dan materi PDF Korea.
  </p>
</a>
            </div>
          </>
        )}

        {view === "grammar" && (
          <section>
            <h2 className="mb-2 text-xl font-bold">Tata Bahasa Korea</h2>
            <p className="mb-5 text-sm text-slate-500">
              Materi dasar tata bahasa untuk persiapan EPS-TOPIK.
            </p>

            <div className="space-y-3">
              {grammarLessons.map((lesson, index) => (
                <article
                  key={lesson.title}
                  className="rounded-xl border bg-white p-4 shadow-sm"
                >
                  <h3 className="font-bold text-blue-900">
                    {index + 1}. {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-500">{lesson.subtitle}</p>
                  <p className="my-3 text-sm">{lesson.explanation}</p>
                  {lesson.examples.map((example, i) => (
                    <div key={example} className="mt-2 rounded-lg bg-slate-50 p-3">
                      <p className="font-semibold">{example}</p>
                      <p className="text-sm text-slate-500">
                        {lesson.meaning[i]}
                      </p>
                      <button
                        onClick={() => speak(example)}
                        className="mt-2 text-sm font-semibold text-blue-700"
                      >
                        🔊 Dengarkan
                      </button>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </section>
        )}

        {view === "simulation" && (
          <section>
            <h2 className="mb-4 text-xl font-bold">Simulasi Ujian EPS-TOPIK</h2>

            {!finished ? (
              <>
                <div className="mb-4 flex items-center justify-between rounded-xl border border-yellow-200 bg-gradient-to-r from-yellow-300 to-amber-400 p-4 text-stone-900 shadow-sm">
                  <div>
                    <p className="text-xs text-yellow-900">Waktu tersisa</p>
                    <p className="text-2xl font-bold">{formatTime(seconds)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-yellow-900">Nomor soal</p>
                    <p className="text-xl font-bold">
                      {current + 1}/{totalQuestions}
                    </p>
                  </div>
                </div>

                <div className="mb-4 h-2 overflow-hidden rounded-full bg-yellow-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-500"    
                    style={{
                      width: `${((current + 1) / totalQuestions) * 100}%`,
                    }}
                  />
                </div>

                <div className="rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm transition-all duration-300">
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                    {question.section === "reading"
                      ? "READING / MEMBACA"
                      : "LISTENING / MENDENGARKAN"}
                  </span>

                  <h3 className="my-5 text-lg font-bold">
                    {question.question}
                  </h3>

                  {question.section === "listening" && question.audioText && (
                    <button
                      onClick={() => speak(question.audioText!)}
                      className="mb-5 w-full rounded-xl bg-blue-50 p-4 font-semibold text-blue-800"
                    >
                      🔊 Putar Audio Bahasa Korea
                    </button>
                  )}

                  <div className="space-y-3">
                    {question.options.map((option, index) => {
                      const key = `${question.section}-${question.id}`;
                      const chosen = answers[key] === index;

                      return (
                        <button
                          key={index}
                          onClick={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [key]: index,
                            }))
                          }
                          className={`w-full rounded-xl border p-4 text-left transition-all duration-200 ${
  chosen
    ? "border-yellow-500 bg-yellow-50 font-semibold text-yellow-900 shadow-sm"
    : "border-yellow-100 bg-white text-stone-700 hover:border-yellow-300 hover:bg-yellow-50/50"
}`}
                        >
                          {String.fromCharCode(65 + index)}. {option}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex justify-between gap-3">
                    <button
                      disabled={current === 0}
                      onClick={() => setCurrent((previous) => previous - 1)}
                      className="rounded-xl border px-4 py-3 disabled:opacity-40"
                    >
                      Sebelumnya
                    </button>
                    <button
                      onClick={nextQuestion}
                      className="rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white"
                    >
                      {current === totalQuestions - 1
                        ? "Selesaikan"
                        : "Berikutnya"}
                    </button>
                  </div>
                </div>
              </>
            ) : (
            <div className="rounded-3xl border border-yellow-200 bg-gradient-to-br from-white via-yellow-50 to-amber-100 p-7 text-center shadow-lg shadow-yellow-100/60 transition-all duration-500">
                <div className="text-4xl">🏆</div>
                <h3 className="mt-3 text-xl font-bold">Ujian Selesai</h3>
                <p className="mt-2 text-slate-500">Hasil simulasi kamu</p>
                <p className="my-4 text-4xl font-bold text-blue-800">
                  {Math.round(
                    (allQuestions.filter(
                      (q) => answers[`${q.section}-${q.id}`] === q.answer
                    ).length /
                      totalQuestions) *
                      100
                  )}
                  %
                </p>
                <p>
                  Benar{" "}
                  {
                    allQuestions.filter(
                      (q) => answers[`${q.section}-${q.id}`] === q.answer
                    ).length
                  }{" "}
                  dari {totalQuestions} soal
                </p>
                <button
                  onClick={goHome}
                  className="mt-6 rounded-xl bg-blue-800 px-6 py-3 font-semibold text-white"
                >
                  Kembali ke Dashboard
                </button>
                
<div className="mt-8 border-t border-yellow-100 pt-6 text-left">
  <h3 className="mb-4 text-xl font-bold text-stone-800">
    📋 Koreksi dan Pembahasan
  </h3>

  <div className="space-y-4">
    {allQuestions.map((q, index) => {
      const key = `${q.section}-${q.id}`;
      const selected = answers[key];
      const isCorrect = selected === q.answer;

      return (
        <article
          key={key}
          className="group rounded-2xl border border-yellow-200/70 bg-gradient-to-br from-white to-yellow-50/40 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-300 hover:shadow-md"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
  <h4 className="font-bold text-stone-800">
    Soal {index + 1}
  </h4>
  <p className="mt-1 text-xs font-semibold tracking-wide text-yellow-700">
    {q.section === "reading"
      ? "READING / MEMBACA"
      : "LISTENING / MENDENGARKAN"}
  </p>
</div>
<span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm transition-all duration-300 ${
  isCorrect
    ? "border border-green-200 bg-green-50 text-green-700"
    : "border border-red-200 bg-red-50 text-red-700"
}`}
            >
              {isCorrect ? "BENAR" : "SALAH"}
            </span>
          </div>

          <p className="mb-3 text-sm font-semibold">
            {q.question}
          </p>

         <p className="mt-3 rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
  <span className="font-semibold">Jawaban kamu:</span>{" "}
  {selected === undefined
    ? "Belum dijawab"
    : `${String.fromCharCode(65 + selected)}. ${q.options[selected]}`}
</p>
          <p className="mt-1 text-sm font-semibold text-green-700">
            Kunci jawaban:{" "}
            {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
          </p>

          <div className="mt-3 rounded-2xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50 p-4 shadow-sm transition-all duration-300">
            <p className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-yellow-800">
              PEMBAHASAN
            </p>
            <p className="mt-3 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-semibold text-green-800">
              {q.explanation || "Belum tersedia pembahasan untuk soal ini."}
            </p>
          </div>
        </article>
      );
    })}
  </div>
</div>

              </div>
            )}
          </section>
        )}

        {(view === "reading" || view === "listening") && (
          <section>
            <h2 className="mb-2 text-xl font-bold">
              {view === "reading"
                ? "Latihan Membaca"
                : "Latihan Mendengarkan"}
            </h2>
            <p className="mb-4 text-sm text-slate-500">
              {pack.title} — {pack.level}
            </p>

            {!practiceFinished ? (
              <div className="rounded-2xl border bg-white p-5 shadow-sm">
                <div className="mb-4 flex justify-between text-sm text-slate-500">
                  <span>
                    Soal {current + 1} dari {practiceQuestions.length}
                  </span>
                  <span>
                    {view === "reading" ? "READING" : "LISTENING"}
                  </span>
                </div>

                <h3 className="mb-5 font-bold">
                  {practiceQuestions[current].question}
                </h3>

                {view === "listening" &&
                  practiceQuestions[current].audioText && (
                    <button
                      onClick={() =>
                        speak(practiceQuestions[current].audioText!)
                      }
                      className="mb-5 w-full rounded-xl bg-blue-50 p-4 font-semibold text-blue-800"
                    >
                      🔊 Putar Audio
                    </button>
                  )}

                <div className="space-y-3">
                  {practiceQuestions[current].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        setPracticeAnswers((previous) => ({
                          ...previous,
                          [String(practiceQuestions[current].id)]: index,
                        }))
                      }
                      className={`w-full rounded-xl border p-4 text-left ${
                        practiceAnswers[
                          String(practiceQuestions[current].id)
                        ] === index
                          ? "border-blue-700 bg-blue-50 font-semibold"
                          : "border-slate-200"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}. {option}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    if (current < practiceQuestions.length - 1) {
                      setCurrent((previous) => previous + 1);
                    } else {
                      finishPractice();
                    }
                  }}
                  className="mt-6 w-full rounded-xl bg-blue-800 p-3 font-semibold text-white"
                >
                  {current === practiceQuestions.length - 1
                    ? "Selesaikan Latihan"
                    : "Soal Berikutnya"}
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <h3 className="text-xl font-bold">Latihan Selesai!</h3>
                <p className="my-4 text-3xl font-bold text-blue-800">
                  {Math.round(
                    (practiceQuestions.filter(
                      (q) => practiceAnswers[String(q.id)] === q.answer
                    ).length /
                      practiceQuestions.length) *
                      100
                  )}
                  %
                </p>
                <p>
                  Benar{" "}
                  {
                    practiceQuestions.filter(
                      (q) => practiceAnswers[String(q.id)] === q.answer
                    ).length
                  }{" "}
                  dari {practiceQuestions.length} soal.
                </p>
                <button
                  onClick={goHome}
                  className="mt-5 rounded-xl bg-blue-800 px-6 py-3 text-white"
                >
                  Kembali ke Dashboard
                </button>
              </div>
            )}
          </section>
        )}

        {view === "progress" && (
          <section>
            <h2 className="mb-2 text-xl font-bold">Progress Belajar</h2>
            <p className="mb-5 text-sm text-slate-500">
              Riwayat hasil simulasi dan latihan yang tersimpan di browser ini.
            </p>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-xs text-slate-500">Jumlah latihan</p>
                <p className="text-2xl font-bold">{results.length}</p>
              </div>
              <div className="interactive-card rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm">
                <p className="text-xs text-slate-500">Rata-rata nilai</p>
                <p className="text-2xl font-bold">
                  {results.length
                    ? Math.round(
                        results.reduce((sum, item) => sum + item.percentage, 0) /
                          results.length
                      )
                    : 0}
                  %
                </p>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="rounded-xl bg-white p-6 text-center text-slate-500">
                Belum ada hasil latihan. Mulai latihan untuk melihat progress.
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((item, index) => (
                  <article
                    key={`${item.date}-${index}`}
                    className="rounded-xl border bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{item.type}</h3>
                        <p className="text-xs text-slate-500">{item.date}</p>
                        <p className="mt-1 text-sm">{item.pack}</p>
                      </div>
                      <p className="text-xl font-bold text-blue-800">
                        {item.percentage}%
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                      Benar {item.correct} dari {item.total} soal
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <footer className="mt-8 border-t bg-white px-5 py-5 text-center text-xs text-slate-400">
        GAPJAGI CONNECT · EPS-TOPIK Learning
      </footer>
    </main>
  );
}
