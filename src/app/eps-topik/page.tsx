
"use client";

import { useEffect, useState } from "react";
import { examPacks } from "./data/packs";

type Mode = "reading" | "listening";

export default function EpsTopikPage() {
  const [selectedPack, setSelectedPack] = useState(1);
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<Mode>("reading");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(50 * 60);

  const pack = examPacks.find((item) => item.id === selectedPack)!;

  const reading = pack.reading;
  const listening = pack.listening;

  const questions = mode === "reading" ? reading : listening;

  const question = questions[current];

  const totalCorrect = [...reading, ...listening].filter(
    (item) =>
      answers[`${mode === "reading" ? "reading" : "listening"}-${item.id}`] ===
      item.answer
  ).length;

  const allQuestions = [...reading, ...listening];

  const finalScore = allQuestions.filter((item, index) => {
    const section = index < reading.length ? "reading" : "listening";
    return answers[`${section}-${item.id}`] === item.answer;
  }).length;

  useEffect(() => {
    if (!started || finished) return;

    const timer = window.setInterval(() => {
      setSeconds((previous) => {
        if (previous <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [started, finished]);

  function startExam() {
    setAnswers({});
    setCurrent(0);
    setMode("reading");
    setSeconds(50 * 60);
    setFinished(false);
    setStarted(true);
  }

  function selectAnswer(value: number) {
    setAnswers((previous) => ({
      ...previous,
      [`${mode}-${question.id}`]: value,
    }));
  }

  function nextQuestion() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      return;
    }

    if (mode === "reading") {
      setMode("listening");
      setCurrent(0);
      return;
    }

    setFinished(true);
  }

  function playAudio() {
    if (!question.audioText) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(question.audioText);
    speech.lang = "ko-KR";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
  }

  function formatTime(value: number) {
    const minutes = Math.floor(value / 60);
    const remaining = value % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  }

  function backToMenu() {
    setStarted(false);
    setFinished(false);
    setAnswers({});
    setCurrent(0);
    setMode("reading");
    setSeconds(50 * 60);
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <a href="/" className="text-xl font-extrabold">
          GAPJAGI <span className="text-[#c49a45]">CONNECT</span>
        </a>
        <a href="/" className="text-sm font-semibold">← Beranda</a>
      </header>

      <section className="bg-[#17243a] px-6 py-12 text-white md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-widest text-[#d7b66c]">
            EPS-TOPIK EXAM CENTER
          </p>
          <h1 className="mt-3 text-3xl font-extrabold md:text-5xl">
            Simulasi Ujian EPS-TOPIK
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300">
            Satu rangkaian ujian membaca dan mendengarkan dalam waktu 50 menit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        {!started && !finished && (
          <>
            <h2 className="text-2xl font-extrabold">Pilih Paket Ujian</h2>
            <p className="mt-2 text-sm text-gray-600">
              20 paket latihan dengan tingkat kesulitan bertahap.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {examPacks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedPack(item.id)}
                  className={`rounded-xl border p-4 text-left ${
                    selectedPack === item.id
                      ? "border-[#c49a45] bg-white shadow-md"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <span className="block text-lg font-extrabold">
                    {String(item.id).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    {item.level}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold">{pack.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{pack.description}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#f7f5ef] p-5">
                  <p className="text-2xl">📖</p>
                  <p className="mt-3 font-bold">Membaca (읽기)</p>
                  <p className="mt-1 text-sm text-gray-500">20 soal</p>
                </div>

                <div className="rounded-xl bg-[#f7f5ef] p-5">
                  <p className="text-2xl">🎧</p>
                  <p className="mt-3 font-bold">Mendengarkan (듣기)</p>
                  <p className="mt-1 text-sm text-gray-500">20 soal</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#17243a] p-5 text-white">
                <p className="text-sm text-gray-300">Total waktu ujian</p>
                <p className="mt-1 text-3xl font-extrabold">50:00</p>
                <p className="mt-1 text-xs text-gray-300">40 soal dalam satu sesi</p>
              </div>

              <button
                onClick={startExam}
                className="mt-6 w-full rounded-full bg-[#17243a] px-6 py-4 font-bold text-white"
              >
                Mulai Ujian →
              </button>
            </div>
          </>
        )}

        {started && !finished && (
          <div className="rounded-2xl bg-white p-5 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#b18a3c]">
                  {pack.title} · {mode === "reading" ? "MEMBACA (읽기)" : "MENDENGARKAN (듣기)"}
                </p>
                <h2 className="mt-1 text-xl font-extrabold">
                  Soal {current + 1} dari 20
                </h2>
              </div>

              <div className="rounded-xl bg-[#17243a] px-4 py-3 text-lg font-extrabold text-white">
                {formatTime(seconds)}
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <div className={`flex-1 rounded-lg p-3 text-center text-xs font-bold ${
                mode === "reading" ? "bg-[#17243a] text-white" : "bg-gray-100"
              }`}>
                📖 Membaca
              </div>
              <div className={`flex-1 rounded-lg p-3 text-center text-xs font-bold ${
                mode === "listening" ? "bg-[#17243a] text-white" : "bg-gray-100"
              }`}>
                🎧 Mendengarkan
              </div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full bg-[#c49a45]"
                style={{
                  width: `${((mode === "reading" ? current + 1 : 20 + current + 1) / 40) * 100}%`,
                }}
              />
            </div>

            {mode === "listening" && (
              <button
                onClick={playAudio}
                className="mt-8 rounded-full bg-[#17243a] px-6 py-3 font-bold text-white"
              >
                ▶ Putar Audio Korea
              </button>
            )}

            <div className="mt-8 rounded-xl bg-[#f7f5ef] p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Pertanyaan
              </p>
              <h3 className="mt-3 text-lg font-bold leading-8">
                {question.question}
              </h3>
            </div>

            <div className="mt-6 space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => selectAnswer(index)}
                  className={`w-full rounded-xl border p-4 text-left text-sm font-medium ${
                    answers[`${mode}-${question.id}`] === index
                      ? "border-[#c49a45] bg-[#fffaf0]"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <span className="mr-3 font-extrabold text-[#b18a3c]">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-between gap-3">
              <button
                disabled={current === 0}
                onClick={() => setCurrent(current - 1)}
                className="rounded-full border border-gray-300 px-5 py-3 text-sm font-bold disabled:opacity-30"
              >
                ← Sebelumnya
              </button>

              <button
                onClick={nextQuestion}
                className="rounded-full bg-[#17243a] px-6 py-3 text-sm font-bold text-white"
              >
                {current === 19
                  ? mode === "reading"
                    ? "Lanjut Mendengarkan →"
                    : "Selesaikan Ujian"
                  : "Berikutnya →"}
              </button>
            </div>
          </div>
        )}

        {finished && (
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-bold text-[#b18a3c]">HASIL SIMULASI</p>
            <h2 className="mt-2 text-3xl font-extrabold">Ujian Selesai!</h2>

            <div className="mt-6 rounded-xl bg-[#17243a] p-7 text-center text-white">
              <p className="text-sm text-gray-300">Nilai Total</p>
              <p className="mt-2 text-5xl font-extrabold">
                {Math.round((finalScore / 40) * 100)}
              </p>
              <p className="mt-2 text-sm text-gray-300">
                {finalScore} benar dari 40 soal
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#f7f5ef] p-4">
                <p className="text-sm text-gray-500">Membaca</p>
                <p className="mt-1 text-2xl font-extrabold">
                  {reading.filter(q => answers[`reading-${q.id}`] === q.answer).length}/20
                </p>
              </div>
              <div className="rounded-xl bg-[#f7f5ef] p-4">
                <p className="text-sm text-gray-500">Mendengarkan</p>
                <p className="mt-1 text-2xl font-extrabold">
                  {listening.filter(q => answers[`listening-${q.id}`] === q.answer).length}/20
                </p>
              </div>
            </div>

            <h3 className="mt-8 text-xl font-extrabold">Pembahasan Jawaban</h3>

            <div className="mt-4 space-y-4">
              {allQuestions.map((item, index) => {
                const section = index < 20 ? "reading" : "listening";
                const userAnswer = answers[`${section}-${item.id}`];
                const correct = userAnswer === item.answer;

                return (
                  <div key={`${section}-${item.id}`} className="rounded-xl border border-gray-200 p-4">
                    <p className="text-xs font-bold text-[#b18a3c]">
                      {section === "reading" ? "MEMBACA" : "MENDENGARKAN"} · SOAL {index < 20 ? index + 1 : index - 19}
                    </p>
                    <p className="mt-2 font-bold">{item.question}</p>
                    <p className={`mt-2 text-sm font-bold ${correct ? "text-green-700" : "text-red-600"}`}>
                      {correct ? "Benar" : "Belum tepat"}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Jawaban: {item.options[item.answer]}
                    </p>
                    <p className="mt-2 text-sm text-gray-500">{item.explanation}</p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={startExam}
              className="mt-8 w-full rounded-full bg-[#17243a] px-6 py-4 font-bold text-white"
            >
              Ulangi Ujian
            </button>

            <button
              onClick={backToMenu}
              className="mt-3 w-full rounded-full border border-gray-300 px-6 py-4 font-bold"
            >
              Kembali ke Paket
            </button>
          </div>
        )}
      </section>

      <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 GAPJAGI CONNECT
      </footer>
    </main>
  );
}
