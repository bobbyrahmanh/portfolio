"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "./data";
import { ANIMATION_CONFIG } from "./motion/animationConfig";
import { usePrefersReducedMotion } from "./motion/usePrefersReducedMotion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Works", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const heroTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const timer = window.setTimeout(() => setRevealed(true), 80);

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!heroTextRef.current) return;
        const y = window.scrollY;
        if (y > window.innerHeight) return;
        const shiftY = y * -0.14;
        const fade = Math.max(1 - y / (window.innerHeight * 0.85), 0.15);
        heroTextRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        heroTextRef.current.style.opacity = fade.toFixed(3);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const heroLineStyle = (idx: number): React.CSSProperties =>
    reducedMotion
      ? {}
      : {
          transform: revealed ? "translate3d(0, 0%, 0)" : "translate3d(0, 112%, 0)",
          opacity: revealed ? 1 : 0,
          transitionProperty: "transform, opacity",
          transitionDuration: "720ms",
          transitionTimingFunction: ANIMATION_CONFIG.easings.reveal,
          transitionDelay: `${idx * 110}ms`,
        };

  return (
    <section
      id="home"
      className="flex min-h-screen w-full items-center justify-center bg-transparent p-3 sm:p-5 lg:p-8"
    >
      {/* Kartu Putih Utama */}
      <div className="flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1440px] flex-col rounded-[24px] bg-white shadow-[0_20px_60px_-15px_rgba(16,34,47,0.08)] sm:min-h-[calc(100vh-2.5rem)] lg:min-h-[calc(100vh-4rem)]">
        {/* Navbar di dalam kartu */}
        <header className="relative border-b border-slate-100 px-6 py-5 sm:px-12 lg:px-24 lg:py-6">
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={() => setActiveNav("Home")}
              className="text-sm font-semibold tracking-tight text-[#10222F] transition-colors hover:text-[#3F6FF2] sm:text-[15px]"
            >
              {profile.shortName}
            </a>

            {/* Menu Desktop */}
            <nav aria-label="Main Navigation" className="hidden md:block">
              <ul className="flex items-center gap-8 lg:gap-11">
                {navItems.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setActiveNav(item.label)}
                        className={`relative py-2 text-sm font-medium transition-colors duration-200 lg:text-[15px] ${
                          isActive
                            ? "text-[#10222F] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-full after:rounded-full after:bg-[#3F6FF2]"
                            : "text-[#10222F]/80 hover:text-[#3F6FF2] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-0 after:rounded-full after:bg-[#3F6FF2] after:transition-all after:duration-200 hover:after:w-full"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Tombol Hamburger (Tablet / Mobile) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg p-2 text-[#10222F] transition-colors hover:bg-slate-100 hover:text-[#3F6FF2] md:hidden"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>

          {/* Menu Dropdown Mobile */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="mt-4 border-t border-slate-100 pt-4 md:hidden"
            >
              <ul className="flex flex-col gap-3">
                {navItems.map((item) => {
                  const isActive = activeNav === item.label;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveNav(item.label);
                          setMobileMenuOpen(false);
                        }}
                        className={`inline-block py-1 text-sm font-medium transition-colors ${
                          isActive
                            ? " border-b-2 border-[#3F6FF2] text-[#3F6FF2]"
                            : "text-[#10222F]/80 hover:text-[#3F6FF2]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </header>

        {/* Konten Hero Dua Kolom */}
        <div className="flex flex-1 flex-col justify-between px-6 py-10 sm:px-12 sm:py-12 lg:px-24 lg:py-16">
          <div className="my-auto grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Kolom Kiri: Teks & Tombol Contact */}
            <div
              ref={heroTextRef}
              className="order-2 flex flex-col items-center text-center will-change-[transform,opacity] md:order-1 md:items-start md:text-left"
            >
              <h1 className="text-3xl font-bold leading-[1.22] tracking-tight text-[#10222F] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
                <span className="block overflow-hidden pb-1">
                  <span style={heroLineStyle(0)} className="block will-change-[transform,opacity]">
                    Hi,
                  </span>
                </span>
                <span className="mt-0.5 block overflow-hidden pb-1">
                  <span style={heroLineStyle(1)} className="block will-change-[transform,opacity]">
                    I&apos;am{" "}
                    <span className="text-[#3F6FF2]">{profile.shortName}</span>
                  </span>
                </span>
                <span className="mt-0.5 block overflow-hidden pb-1">
                  <span style={heroLineStyle(2)} className="block will-change-[transform,opacity]">
                    {profile.role}
                  </span>
                </span>
              </h1>

              <a
                href="#contact"
                style={heroLineStyle(3)}
                className="mt-8 inline-block rounded-[6px] bg-[#3F6FF2] px-10 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2f5ee0] hover:shadow-md hover:shadow-[#3F6FF2]/30 active:translate-y-0 sm:mt-10 sm:text-base"
              >
                Contact
              </a>
            </div>

            {/* Kolom Kanan: Foto di dalam Blob Organik Biru */}
            <div className="order-1 flex justify-center md:order-2 md:justify-end">
              <div className="relative w-64 sm:w-80 md:w-[380px] lg:w-[460px] xl:w-[510px]">
                {/* Elemen img untuk aksesibilitas dan pembaca layar */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photo}
                  alt={`Foto potret ${profile.name}, ${profile.role}`}
                  className="sr-only"
                />

                <svg
                  viewBox="0 0 479 467"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={`Foto potret ${profile.name}, ${profile.role}`}
                  className="h-auto w-full drop-shadow-[0_12px_25px_rgba(63,111,242,0.18)]"
                >
                  <title>{`Foto potret ${profile.name}, ${profile.role}`}</title>
                  <defs>
                    <clipPath id="hero-blob-clip">
                      <path d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#hero-blob-clip)">
                    {/* Latar Blob Biru */}
                    <path
                      fill="#3F6FF2"
                      d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"
                    />
                    {/* Foto Bobby terpotong mengikuti lengkung blob */}
                    <image
                      href={profile.photo}
                      x="-12"
                      y="-125"
                      width="525"
                      height="700"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Kiri Bawah: Ikon Sosial Media (LinkedIn, Instagram, GitHub) */}
          <div className="mt-10 flex items-center justify-center gap-7 md:mt-12 md:justify-start">
            {/* LinkedIn */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#10222F] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#3F6FF2]"
            >
              <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M4.98 3.5C4.98 4.881 3.87 6 2.5 6S.02 4.881.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM5 8H0v16h5V8zm7.982 0H8.014v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0V24H24V13.869c0-7.88-8.922-7.593-11.018-3.714V8z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[#10222F] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#3F6FF2]"
            >
              <svg className="h-[19px] w-[19px] fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#10222F] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#3F6FF2]"
            >
              <svg className="h-[19px] w-[19px] fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
