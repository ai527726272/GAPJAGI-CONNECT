
"use client";

import { useEffect, useState } from "react";

const menus = [
  {
    number: "01",
    title: "EPS-TOPIK",
    description: "Informasi ujian dan persiapan seleksi Korea.",
    href: "/eps-topik",
  },
  {
    number: "02",
    title: "Belajar Korea",
    description: "Materi bahasa Korea untuk pemula.",
    href: "/belajar-korea",
  },
  {
    number: "03",
    title: "Informasi CPMI",
    description: "Panduan dan informasi calon pekerja migran.",
    href: "/informasi-cpmi",
  },
  {
    number: "04",
    title: "Berita Korea",
    description: "Informasi dan perkembangan terbaru Korea.",
    href: "/berita-korea",
  },
];
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffdf7] text-stone-800">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-yellow-200/60 bg-white/75 shadow-sm backdrop-blur-xl transition-all duration-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              GAPJAGI<span className="text-yellow-500">.</span>
            </h1>
            <p className="text-[10px] tracking-[3px] text-stone-500">
              CONNECT
            </p>
            <p className="mt-2 text-[9px] font-medium tracking-[1.5px] text-gray-400">
  Designed &amp; Developed by Alwi
</p>
          </div>

          <nav className="hidden gap-7 text-sm font-medium md:flex">
            {menus.map((item) => (
              <a
                key={item.number}
                href={item.href}
                className="transition-colors hover:text-yellow-600"
              >
                {item.title}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="interactive-button mt-9 inline-block rounded-full bg-stone-900 px-8 py-4 text-sm font-semibold text-white"
            aria-label="Buka menu navigasi"
          >
            {menuOpen ? "Tutup ✕" : "Menu ☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="animate-fade-in border-t border-yellow-100 bg-white px-6 py-5 md:hidden">
            {menus.map((item) => (
              <a
                key={item.number}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-yellow-50 py-4 font-medium transition-colors hover:text-yellow-600"
              >
                {item.title}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 px-6 py-24 md:py-36"
      >
        <div className="hero-decoration pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full border border-white/30" />

<div className="hero-decoration-delayed pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full border border-white/30" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="animate-fade-up mb-6 text-xs font-bold tracking-[4px] text-yellow-950">
            KOREA INFORMATION & EDUCATION PORTAL
          </p>

          <h2 className="animate-fade-up max-w-3xl text-4xl font-bold leading-tight text-stone-900 md:text-6xl">
            Your Gateway to
            <span className="block text-white">
              South Korea.
            </span>
          </h2>

          <p className="animate-fade-up mt-7 max-w-xl text-sm leading-7 text-stone-800 md:text-base">
            Satu portal untuk mendapatkan informasi,
            edukasi, dan panduan perjalanan menuju
            dunia kerja dan kehidupan di Korea Selatan.
          </p>

          <a
            href="#layanan"
            className="interactive-button mt-9 inline-block rounded-full bg-stone-900 px-8 py-4 text-sm font-semibold text-white"
          >
            Mulai Jelajahi →
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="layanan" className="mx-auto max-w-7xl px-6 py-20">
        <p className="animate-fade-up text-xs font-bold tracking-[3px] text-yellow-700">
          EXPLORE OUR SERVICES
        </p>

        <h2 className="reveal-on-scroll mt-3 text-3xl font-bold">
  Informasi dalam Satu Portal
</h2>

        <p className="reveal-on-scroll mt-3 max-w-xl text-sm leading-7 text-stone-500">
          Temukan berbagai informasi dan layanan
          untuk mempersiapkan perjalananmu ke Korea Selatan.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {menus.map((menu, index) => (
            <a
              key={menu.number}
              href={menu.href}
              style={{ animationDelay: `${index * 120}ms` }}
              className="interactive-card reveal-on-scroll group rounded-2xl border border-yellow-100 bg-white p-7 shadow-sm"
            >
              <span className="text-sm font-bold text-yellow-600">
                {menu.number}
              </span>

              <h3 className="mt-8 text-lg font-bold">
                {menu.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-stone-500">
                {menu.description}
              </p>

              <p className="mt-7 text-sm font-bold text-yellow-700 transition-transform group-hover:translate-x-2">
                Pelajari →
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="tentang" className="bg-yellow-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="reveal-on-scroll text-xs font-bold tracking-[3px] text-yellow-700">
            ABOUT GAPJAGI CONNECT
          </p>

          <h2 className="reveal-on-scroll mt-4 max-w-2xl text-3xl font-bold">
            Menghubungkan Informasi,
            Membangun Masa Depan.
          </h2>

          <p className="reveal-on-scroll mt-5 max-w-2xl text-sm leading-7 text-stone-600">
            GAPJAGI CONNECT hadir sebagai portal informasi
            dan edukasi Korea Selatan yang mudah diakses,
            informatif, dan terpercaya.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-yellow-400 px-6 py-10 text-stone-900">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-bold tracking-wider">
            GAPJAGI CONNECT
          </h2>

          <p className="mt-3 text-xs text-stone-700">
            Korea Information & Education Portal
          </p>

          <div className="mt-8 border-t border-yellow-600/30 pt-6 text-xs text-stone-700">
            © 2026 GAPJAGI CONNECT. All rights reserved.
          </div>
        </div>
      </footer>

    </main>
  );
}
