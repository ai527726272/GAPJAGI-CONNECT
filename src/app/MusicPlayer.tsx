
"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldResume = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function handlePractice(event: Event) {
      if (!audio) return;

      const customEvent = event as CustomEvent<{ active: boolean }>;
      const active = customEvent.detail.active;

      if (active) {
        if (!audio.paused) {
          shouldResume.current = true;
          audio.pause();
          setIsPlaying(false);
        }
      } else if (shouldResume.current) {
        shouldResume.current = false;

        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }

    window.addEventListener(
      "gapjagi:practice-mode",
      handlePractice
    );

    return () => {
      window.removeEventListener(
        "gapjagi:practice-mode",
        handlePractice
      );
    };
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      shouldResume.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/17132017-koreana-60-final-207926.mp3"
        loop
        preload="none"
      />

      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
        className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-full border border-yellow-300 bg-white/95 px-4 py-3 text-sm font-semibold text-stone-800 shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-yellow-50"
      >
        <span>{isPlaying ? "🔊" : "🎵"}</span>
        <span>{isPlaying ? "Musik ON" : "Musik OFF"}</span>
      </button>
    </>
  );
}
