"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "./data";

function ProjectThumbnail({ project, index }: { project: Project; index: number }) {
  const [imgError, setImgError] = useState(false);
  const tiltClass = index % 2 === 0 ? "-rotate-[0.8deg]" : "rotate-[0.8deg]";

  return (
    <div className="relative mb-6">
      {/* Aksen blob organik biru di belakang sudut gambar agar senada dengan Hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className={`pointer-events-none absolute -z-0 h-32 w-32 opacity-20 transition-transform duration-500 ease-out group-hover:scale-110 ${
          index % 2 === 0 ? "-right-4 -top-4" : "-left-4 -top-4"
        }`}
      >
        <path
          fill="#3F6FF2"
          d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.5,81.4,29,72.4,41.2C63.4,53.4,51,63.3,36.8,70.2C22.6,77.1,6.6,81,-8.9,79.7C-24.4,78.4,-39.4,71.9,-52.1,62.3C-64.8,52.7,-75.2,40,-80.7,25.2C-86.2,10.4,-86.8,-6.5,-81.8,-21.7C-76.8,-36.9,-66.2,-50.4,-53,-58.1C-39.8,-65.8,-24,-67.7,-8.6,-70.8C6.8,-73.9,30.6,-83.6,44.7,-76.4Z"
          transform="translate(100 100)"
        />
      </svg>

      {/* Bingkai Gambar dengan sedikit rotasi organik yang melurus saat hover */}
      <div
        className={`relative z-10 aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EAEFFD] shadow-[0_10px_28px_-10px_rgba(16,34,47,0.12)] transition-transform duration-500 ease-out group-hover:rotate-0 ${tiltClass}`}
      >
        {!imgError && project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`Screenshot proyek ${project.title}`}
            onError={() => setImgError(true)}
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Placeholder visual rapi jika screenshot belum tersedia */
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EAEFFD] via-[#f4f7ff] to-[#dce7fe] p-5 sm:p-6">
            <svg
              aria-hidden="true"
              viewBox="0 0 479 467"
              className="pointer-events-none absolute -bottom-16 -right-12 h-56 w-56 opacity-20"
            >
              <path
                fill="#3F6FF2"
                d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"
              />
            </svg>

            {/* Bar atas ala browser */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F6FF2]/15" />
              </div>
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#3F6FF2] backdrop-blur-sm">
                {project.year}
              </span>
            </div>

            {/* Label judul di tengah preview */}
            <div className="relative z-10 my-auto">
              <p className="text-xs font-medium uppercase tracking-wider text-[#3F6FF2]">
                Project Preview
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-[#10222F] sm:text-xl">
                {project.title}
              </p>
            </div>

            <p className="relative z-10 text-[11px] font-light text-[#10222F]/55">
              Tambahkan screenshot di <span className="font-medium text-[#10222F]/75">public{project.image}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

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
      const card = cardRefs.current[targetIndex];
      setActiveIndex(targetIndex);

      if (track && card) {
        const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
        track.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [reducedMotion]
  );

  // Sinkronkan indikator aktif saat pengguna swipe/scroll
  const handleTrackScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const distance = Math.abs(trackCenter - cardCenter);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    });
  };

  // Autoplay opsional: berhenti saat hover/fokus/drag dan hormati prefers-reduced-motion
  useEffect(() => {
    if (isPaused || isDragging || reducedMotion || projects.length <= 1) return;
    const timer = window.setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, isDragging, reducedMotion, scrollToIndex]);

  // Drag dengan mouse pada desktop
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

  // Navigasi keyboard (panah kiri/kanan)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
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
      className="relative overflow-hidden bg-[#EAEFFD] py-20 sm:py-24 lg:py-28"
    >
      {/* Header Section */}
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
          <div>
            <h2
              id="works-heading"
              className="text-3xl font-bold tracking-tight text-[#10222F] sm:text-4xl lg:text-[2.75rem]"
            >
              My <span className="text-[#3F6FF2]">Works</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-[#10222F]/70 sm:text-[15px]">
              Proyek pilihan yang telah saya bangun — mulai dari pipeline NLP hingga aplikasi web interaktif.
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
              className="grid h-11 w-11 place-items-center rounded-full bg-[#3F6FF2] text-white shadow-sm shadow-[#3F6FF2]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2f5ee0] hover:shadow-md hover:shadow-[#3F6FF2]/35 active:translate-y-0"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Area Slider */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Daftar proyek portofolio"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          endMouseDrag();
        }}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="relative mt-10 outline-none focus-visible:ring-2 focus-visible:ring-[#3F6FF2] sm:mt-12"
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endMouseDrag}
          className={`no-scrollbar flex gap-5 overflow-x-auto px-[7vw] pb-10 pt-4 sm:gap-7 sm:px-[15vw] md:px-[19vw] lg:gap-8 lg:px-[calc(50%-290px)] xl:px-[calc(50%-320px)] ${
            isDragging
              ? "cursor-grabbing select-none snap-none scroll-auto"
              : "cursor-grab snap-x snap-mandatory scroll-smooth"
          }`}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={project.title}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => {
                  if (!dragStateRef.current.moved && !isActive) {
                    scrollToIndex(index);
                  }
                }}
                aria-current={isActive ? "true" : undefined}
                className={`group relative flex w-[86vw] shrink-0 snap-center flex-col justify-between rounded-[24px] bg-white p-5 transition-all duration-500 ease-out sm:w-[70vw] sm:p-7 md:w-[62vw] lg:w-[580px] xl:w-[640px] ${
                  isActive
                    ? "scale-100 opacity-100 shadow-[0_24px_60px_-15px_rgba(16,34,47,0.12)] hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-15px_rgba(63,111,242,0.2)]"
                    : "scale-[0.94] opacity-65 shadow-[0_14px_35px_-15px_rgba(16,34,47,0.08)] hover:opacity-90"
                }`}
              >
                <div>
                  <ProjectThumbnail project={project} index={index} />

                  {/* Judul & Tahun */}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold tracking-tight text-[#10222F] sm:text-2xl">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#EAEFFD] px-2.5 py-1 text-xs font-medium text-[#3F6FF2]">
                      {project.year}
                    </span>
                  </div>

                  {/* Deskripsi Singkat */}
                  <p className="mt-3 line-clamp-3 text-sm font-light leading-relaxed text-[#10222F]/70 sm:text-[15px]">
                    {project.description}
                  </p>

                  {/* Tech Stack Chips */}
                  <ul
                    aria-label={`Teknologi yang digunakan di ${project.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-[#EAEFFD] px-3 py-1 text-xs font-medium text-[#3F6FF2]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol Aksi: Live Demo & Source Code */}
                <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      if (dragStateRef.current.moved) e.preventDefault();
                    }}
                    className="inline-flex items-center gap-2 rounded-[6px] bg-[#3F6FF2] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2f5ee0] hover:shadow-md hover:shadow-[#3F6FF2]/30 active:translate-y-0"
                  >
                    Live Demo
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      if (dragStateRef.current.moved) e.preventDefault();
                    }}
                    className="inline-flex items-center gap-2 rounded-[6px] border border-[#3F6FF2]/35 bg-white px-5 py-2.5 text-sm font-medium text-[#10222F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F6FF2] hover:bg-[#EAEFFD]/60 hover:text-[#3F6FF2] active:translate-y-0"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Source Code
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Indikator Titik / Progress & Petunjuk */}
        <div className="mt-2 flex flex-col items-center gap-3 px-6">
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
          <p className="text-xs font-light text-[#10222F]/50">
            Geser, klik kartu samping, atau gunakan tombol panah keyboard (← / →)
          </p>
        </div>
      </div>
    </section>
  );
}
