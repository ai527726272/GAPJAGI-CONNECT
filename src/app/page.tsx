
"use client";

import { useState } from "react";

const menus = [
  {
    number: "01",
    title: "EPS-TOPIK",
    description: "Informasi ujian dan persiapan seleksi Korea.",
    href: "/eps-topik"
  },
  {
    number: "02",
    title: "Belajar Korea",
    description: "Materi bahasa Korea untuk pemula.",
    href: "#belajar"
  },
  {
    number: "03",
    title: "Informasi CPMI",
    description: "Panduan dan informasi calon pekerja migran.",
    href: "#cpmi"
  },
  {
    number: "04",
    title: "Berita Korea",
    description: "Informasi dan perkembangan terbaru Korea.",
    href: "#berita"
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#17243a]">

      
<header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
    <div>
      <h1 className="text-xl font-bold tracking-wide text-[#17243a]">
        GAPJAGI<span className="text-[#d4b76d]">.</span>
      </h1>
      <p className="text-[10px] tracking-[3px] text-gray-500">
        CONNECT
      </p>
    </div>

    <nav className="hidden gap-7 text-sm font-medium text-[#17243a] md:flex">
      {menus.map((item) => (
        <a key={item.number} href={item.href} className="hover:text-[#c5a455]">
          {item.title}
        </a>
      ))}
    </nav>

    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="rounded-full bg-[#17243a] px-6 py-3 text-sm font-semibold text-white md:hidden"
      aria-label="Buka menu navigasi"
    >
      {menuOpen ? "Tutup ✕" : "Menu ☰"}
    </button>
  </div>

  {menuOpen && (
    <nav className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">
      {menus.map((item) => (
        <a
          key={item.number}
          href={item.href}
          onClick={() => setMenuOpen(false)}
          className="block border-b border-gray-100 py-4 font-medium text-[#17243a]"
        >
          {item.title}
        </a>
      ))}
    </nav>
  )}
</header>


      <section id="beranda"
        className="relative overflow-hidden bg-[#17243a] px-6 py-24 text-white md:py-36">

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-6 text-xs tracking-[4px] text-[#d4b76d]">
            KOREA INFORMATION & EDUCATION PORTAL
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Your Gateway to
            <span className="block text-[#d4b76d]">
              South Korea.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-7 text-gray-300 md:text-base">
            Satu portal untuk mendapatkan informasi,
            edukasi, dan panduan perjalanan menuju
            dunia kerja dan kehidupan di Korea Selatan.
          </p>

          <a href="#layanan"
            className="mt-9 inline-block rounded-full bg-[#c5a45b] px-8 py-4 text-sm font-semibold text-[#17243a]">
            Mulai Jelajahi →
          </a>
        </div>

        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full border border-[#c5a45b]/20" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full border border-[#c5a45b]/20" />
      </section>

      <section id="layanan" className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-xs font-semibold tracking-[3px] text-[#bd9b50]">
          EXPLORE OUR SERVICES
        </p>

        <h2 className="mt-3 text-3xl font-semibold">
          Informasi dalam Satu Portal
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500">
          Temukan berbagai informasi dan layanan
          untuk mempersiapkan perjalananmu ke Korea Selatan.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {menus.map((menu) => (
            <a
  key={menu.number}
  href={menu.href}
  id={menu.href.replace("#", "")}
              className="group border border-[#e5dfd0] bg-white p-7 transition hover:-translate-y-1 hover:border-[#c5a45b]">
              <span className="text-sm text-[#bd9b50]">
                {menu.number}
              </span>

              <h3 className="mt-8 text-lg font-semibold">
                {menu.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {menu.description}
              </p>

              <p className="mt-7 text-sm font-semibold text-[#bd9b50]">
                Pelajari →
              </p>
            </a>
          ))}
        </div>
      </section>

      <section id="tentang" className="bg-[#eeeae0] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs tracking-[3px] text-[#bd9b50]">
            ABOUT GAPJAGI CONNECT
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold">
            Menghubungkan Informasi,
            Membangun Masa Depan.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-600">
            GAPJAGI CONNECT hadir sebagai portal informasi
            dan edukasi Korea Selatan yang mudah diakses,
            informatif, dan terpercaya.
          </p>
        </div>
      </section>

      <footer className="bg-[#17243a] px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-bold tracking-wider">
            GAPJAGI CONNECT
          </h2>
          <p className="mt-3 text-xs text-gray-400">
            Korea Information & Education Portal
          </p>
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-gray-400">
            © 2026 GAPJAGI CONNECT. All rights reserved.
          </div>
        </div>
      </footer>

    </main>
  );
}

