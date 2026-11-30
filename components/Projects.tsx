"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects, type Project } from "./data";

function renderAccentedTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className="text-[#10222F]">{title}</span>;
  }
  const lastWord = words.pop();
  return (
    <>
      <span className="text-[#10222F]">{words.join(" ")} </span>
      <span className="text-[#3F6FF2]">{lastWord}</span>
    </>
  );
}

function ImageWithFallback({
  src,
  alt,
  title,
  year,
  className = "",
  fit = "natural",
}: {
  src: string;
  alt: string;
  title: string;
  year: string;
  className?: string;
  fit?: "natural" | "fill";
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!failed && src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        draggable={false}
        onError={() => setFailed(true)}
        className={
          fit === "fill"
            ? `h-full w-full object-cover ${className}`
            : `block h-auto w-full ${className}`
        }
      />
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EAEFFD] via-[#f5f8ff] to-[#EAEFFD] p-6 text-left ${
        fit === "fill" ? "h-full" : "aspect-[16/9]"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 479 467"
        className="pointer-events-none absolute -bottom-16 -right-12 h-60 w-60 opacity-20"
      >
        <path
          fill="#3F6FF2"
          d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/45" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/15" />
        </div>
        <span className="rounded-full bg-white/85 px-3 py-0.5 text-xs font-medium text-[#3F6FF2]">
          {year}
        </span>
      </div>

      <div className="relative z-10 my-auto">
        <p className="text-xs font-medium uppercase tracking-wider text-[#3F6FF2]">
          Project Preview
        </p>
        <p className="mt-1 text-xl font-bold tracking-tight text-[#10222F] sm:text-2xl">
          {title}
        </p>
      </div>

      <p className="relative z-10 text-xs font-light text-[#10222F]/55">
        Tambahkan screenshot di <span className="font-medium text-[#10222F]/75">public{src}</span>
      </p>
    </div>
  );
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const isDrawerOpen = selectedIndex !== null;
  const selectedProject: Project | null =
    selectedIndex !== null ? projects[selectedIndex] ?? null : null;

  // Gabungkan image utama + gallery unik untuk tampilan drawer
  const drawerImages = useMemo(() => {
    if (!selectedProject) return [];
    const list = [selectedProject.image, ...(selectedProject.gallery ?? [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [selectedProject]);

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [selectedIndex]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const total = projects.length;
      if (total === 0) return;
      const targetIndex = ((index % total) + total) % total;
      const track = trackRef.current;
      const slide = slideRefs.current[targetIndex];
      setActiveIndex(targetIndex);

      if (track && slide) {
        const targetLeft = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion]
  );

  const openDrawer = (index: number, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedIndex(index);
    scrollToIndex(index);
  };

  const closeDrawer = useCallback(() => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const switchDrawerProject = useCallback(
    (delta: number) => {
      if (selectedIndex === null) return;
      const total = projects.length;
      const nextIdx = ((selectedIndex + delta) % total + total) % total;
      setSelectedIndex(nextIdx);
      scrollToIndex(nextIdx);
      lastTriggerRef.current = slideRefs.current[nextIdx];
    },
    [selectedIndex, scrollToIndex]
  );

  // Kunci scroll halaman utama, fokus ke drawer, focus trap, & tutup dengan Esc
  useEffect(() => {
    if (!isDrawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  // Sinkronkan slide aktif saat swipe/scroll
  const handleTrackScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        const distance = Math.abs(trackCenter - slideCenter);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  };

  // Autoplay: berhenti saat hover, fokus, drag, drawer terbuka, atau prefers-reduced-motion
  useEffect(() => {
    if (isPaused || isDragging || isDrawerOpen || reducedMotion || projects.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, isDragging, isDrawerOpen, reducedMotion, scrollToIndex]);

  // Drag mouse pada desktop
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const delta = e.pageX - dragStateRef.current.startX;
    if (Math.abs(delta) > 6) {
      dragStateRef.current.moved = true;
    }
    track.scrollLeft = dragStateRef.current.startScrollLeft - delta;
  };

  const endMouseDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    scrollToIndex(activeIndex);
  };

  // Navigasi keyboard di slider (panah kiri/kanan)
  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isDrawerOpen) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="works-heading"
      className="relative mb-12 flex min-h-screen flex-col justify-center overflow-x-clip bg-transparent py-12 sm:mb-16 sm:py-16"
    >
      {/* Header Section */}
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <h2
              id="works-heading"
              className="text-3xl font-bold tracking-tight text-[#10222F] sm:text-4xl lg:text-[2.75rem]"
            >
              projects
            </h2>
            <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-[#10222F]/70 sm:text-[15px]">
              Klik gambar proyek untuk melihat detail lengkap, tech stack, dan tautan demo.
            </p>
          </div>

          {/* Tombol Panah Kiri/Kanan (Desktop & Tablet) */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Proyek sebelumnya"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#3F6FF2]/25 bg-white text-[#10222F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F6FF2] hover:bg-[#3F6FF2] hover:text-white hover:shadow-md hover:shadow-[#3F6FF2]/25 active:translate-y-0"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Proyek berikutnya"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#3F6FF2]/25 bg-white text-[#10222F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F6FF2] hover:bg-[#3F6FF2] hover:text-white hover:shadow-md hover:shadow-[#3F6FF2]/25 active:translate-y-0"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bagian 1: Slider (Hanya Gambar) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri proyek portofolio"
        tabIndex={0}
        onKeyDown={handleSliderKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          endMouseDrag();
        }}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="relative mt-8 outline-none focus-visible:ring-2 focus-visible:ring-[#3F6FF2] sm:mt-10"
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          className={`no-scrollbar flex items-center gap-6 overflow-x-auto px-[7vw] py-8 sm:gap-8 sm:px-[14vw] md:px-[18vw] lg:gap-10 lg:px-[calc(50%-320px)] xl:px-[calc(50%-350px)] ${
            isDragging
              ? "cursor-grabbing select-none snap-none scroll-auto"
              : "cursor-grab snap-x snap-mandatory scroll-smooth"
          }`}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const tiltClass = index % 2 === 0 ? "-rotate-[1deg]" : "rotate-[1deg]";

            return (
              <button
                key={project.title}
                type="button"
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                onClick={(e) => {
                  if (dragStateRef.current.moved) return;
                  if (isActive) {
                    openDrawer(index, e.currentTarget);
                  } else {
                    scrollToIndex(index);
                  }
                }}
                aria-label={
                  isActive
                    ? `Lihat detail proyek ${project.title}`
                    : `Geser ke proyek ${project.title}`
                }
                aria-current={isActive ? "true" : undefined}
                className={`group relative w-[86vw] shrink-0 snap-center cursor-pointer text-left transition-all duration-500 ease-out focus-visible:outline-none sm:w-[72vw] md:w-[64vw] lg:w-[640px] xl:w-[700px] ${
                  isActive
                    ? "z-10 scale-100 opacity-100"
                    : "z-0 scale-[0.88] opacity-55 hover:opacity-85"
                }`}
              >
                {/* Bingkai Gambar Utama — ukuran mengikuti proporsi asli gambar */}
                <div
                  className={`relative w-full overflow-hidden rounded-[22px] bg-white p-2 shadow-[0_22px_55px_-15px_rgba(16,34,47,0.14)] ring-1 ring-[#10222F]/5 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:shadow-[0_30px_70px_-15px_rgba(63,111,242,0.28)] group-focus-visible:ring-4 group-focus-visible:ring-[#3F6FF2] ${tiltClass}`}
                >
                  <div className="relative w-full overflow-hidden rounded-[16px]">
                    <ImageWithFallback
                      src={project.image}
                      alt={`Screenshot proyek ${project.title}`}
                      title={project.title}
                      year={project.year}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />

                    {/* Pill kecil di pojok kanan bawah saat hover tanpa overlay biru */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-end px-3 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="inline-flex translate-y-1.5 items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#10222F] shadow-md ring-1 ring-[#10222F]/5 transition-transform duration-300 group-hover:translate-y-0">
                        Lihat Detail
                        <svg
                          className="h-3.5 w-3.5 text-[#3F6FF2]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Indikator Titik / Progress & Petunjuk */}
        <div className="mt-2 flex flex-col items-center gap-2.5 px-6">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Pilih proyek">
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan proyek ${index + 1}: ${project.title}`}
                  onClick={() => scrollToIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? "w-8 bg-[#3F6FF2]"
                      : "w-2.5 bg-[#10222F]/20 hover:bg-[#3F6FF2]/50"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Bagian 2: Sidebar Detail (Drawer dari Sisi Kanan) */}
      <div
        aria-hidden={!isDrawerOpen}
        className={`fixed inset-0 z-50 transition-opacity ${
          reducedMotion ? "duration-0" : "duration-300 ease-out"
        } ${
          isDrawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Overlay Gelap Transparan + Blur Tipis */}
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-[#10222F]/45 backdrop-blur-[3px]"
        />

        {/* Panel Drawer */}
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          className={`absolute right-0 top-0 flex h-full w-full flex-col bg-white shadow-[-20px_0_60px_rgba(16,34,47,0.18)] transition-transform sm:w-[68vw] md:w-[60vw] lg:w-[480px] ${
            reducedMotion ? "duration-0" : "duration-300 ease-out"
          } ${isDrawerOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Header Drawer: Navigasi antar proyek + Tombol Tutup (X) */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => switchDrawerProject(-1)}
                aria-label="Proyek sebelumnya"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#10222F] transition-colors hover:border-[#3F6FF2] hover:bg-[#EAEFFD] hover:text-[#3F6FF2]"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                Prev
              </button>
              <button
                type="button"
                onClick={() => switchDrawerProject(1)}
                aria-label="Proyek berikutnya"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#10222F] transition-colors hover:border-[#3F6FF2] hover:bg-[#EAEFFD] hover:text-[#3F6FF2]"
              >
                Next
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Tutup detail proyek"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#EAEFFD] text-[#10222F] transition-all duration-200 hover:bg-[#3F6FF2] hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Konten Drawer (Scrollable secara mandiri) */}
          {selectedProject && (
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Gambar Utama — mengikuti rasio asli gambar */}
              <div className="w-full overflow-hidden rounded-[18px] bg-[#EAEFFD] shadow-sm ring-1 ring-[#10222F]/5">
                <ImageWithFallback
                  src={drawerImages[activeGalleryIdx] ?? selectedProject.image}
                  alt={`Preview ${selectedProject.title}`}
                  title={selectedProject.title}
                  year={selectedProject.year}
                />
              </div>

              {/* Thumbnail Gallery (jika ada lebih dari 1 gambar) */}
              {drawerImages.length > 1 && (
                <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {drawerImages.map((imgSrc, idx) => {
                    const active = idx === activeGalleryIdx;
                    return (
                      <button
                        key={imgSrc + idx}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        aria-label={`Tampilkan gambar ${idx + 1} dari ${selectedProject.title}`}
                        className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-[10px] border-2 transition-all ${
                          active
                            ? "border-[#3F6FF2] ring-2 ring-[#3F6FF2]/25"
                            : "border-transparent opacity-65 hover:opacity-100"
                        }`}
                      >
                        <ImageWithFallback
                          src={imgSrc}
                          alt={`Thumbnail ${idx + 1} ${selectedProject.title}`}
                          title={selectedProject.title}
                          year={selectedProject.year}
                          fit="fill"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Tahun & Judul Proyek */}
              <div className="mt-6 flex items-center gap-2.5">
                <span className="rounded-full bg-[#EAEFFD] px-3 py-1 text-xs font-medium text-[#3F6FF2]">
                  {selectedProject.year}
                </span>
                <span className="text-xs font-light text-[#10222F]/50">
                  Proyek {(selectedIndex ?? 0) + 1} dari {projects.length}
                </span>
              </div>

              <h3
                id="project-drawer-title"
                className="mt-2.5 text-2xl font-bold leading-snug tracking-tight sm:text-[1.75rem]"
              >
                {renderAccentedTitle(selectedProject.title)}
              </h3>

              {/* Deskripsi Lengkap */}
              <p className="mt-4 text-sm font-light leading-[1.8] text-[#10222F]/75 sm:text-[15px]">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#10222F]/60">
                  Tech Stack
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-[#EAEFFD] px-3.5 py-1.5 text-xs font-medium text-[#3F6FF2]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Footer Drawer: Tombol Live Demo & Source Code */}
          {selectedProject && (
            <div className="border-t border-slate-100 bg-white px-6 py-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#3F6FF2] px-4 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2f5ee0] hover:shadow-md hover:shadow-[#3F6FF2]/30 active:translate-y-0"
                >
                  Live Demo
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>

                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#3F6FF2]/35 bg-white px-4 py-3 text-sm font-medium text-[#10222F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F6FF2] hover:bg-[#EAEFFD]/60 hover:text-[#3F6FF2] active:translate-y-0"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  Source Code
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
