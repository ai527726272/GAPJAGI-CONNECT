
"use client";

import Link from "next/link";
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

            <div className="mt-3 flex items-center justify-center gap-4">
              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@gapjagi_?_r=1&_t=ZS-9CiSK2q719Q"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok GAPJAGI"
                title="TikTok GAPJAGI"
                className="text-stone-500 transition hover:scale-110 hover:text-black"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.11V2h-3.4v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 0 1 0-5.8c.3 0 .59.05.87.14v-3.48a6.3 6.3 0 1 0 5.43 6.24V8.7a8.2 8.2 0 0 0 4.8 1.54V6.85a4.8 4.8 0 0 1-1.03-.16z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://chat.whatsapp.com/KzM4UpmqD4LBasan8i2suX?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Grup WhatsApp GAPJAGI"
                title="Grup WhatsApp GAPJAGI"
                className="text-stone-500 transition hover:scale-110 hover:text-green-600"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.55 0 .2 5.35.2 11.92c0 2.1.55 4.15 1.6 5.96L.1 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.8 11.8 0 0 0-3.53-8.43ZM12.13 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.23-.37a9.84 9.84 0 1 1 8.36 4.62Zm5.4-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.75-.72 2-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden gap-7 text-sm font-medium md:flex">
            {menus.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="transition-colors hover:text-yellow-600"
              >
                {item.title}
              </Link>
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

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <nav className="animate-fade-in border-t border-yellow-100 bg-white px-6 py-5 md:hidden">
            {menus.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-yellow-50 py-4 font-medium transition-colors hover:text-yellow-600"
              >
                {item.title}
              </Link>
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
            KOREA INFORMATION &amp; EDUCATION PORTAL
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
            <Link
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
            </Link>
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
            Korea Information &amp; Education Portal
          </p>

          <div className="mt-8 border-t border-yellow-600/30 pt-6 text-xs text-stone-700">
            © 2026 GAPJAGI CONNECT. All rights reserved.
          </div>
        </div>
      </footer>

    </main>
  );
}
