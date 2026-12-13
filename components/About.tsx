"use client";

import { profile } from "./data";
import ScrollTextReveal from "./motion/ScrollTextReveal";
import SplitHeading from "./motion/SplitHeading";

export default function About() {
  return (
    <section id="about" className="relative bg-transparent text-white">
      {/* Lengkungan asimetris atas — sisi kiri meleleh naik menembus ke bawah section Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mb-px -mt-24 w-full overflow-hidden leading-none text-brand sm:-mt-32 lg:-mt-48"
      >
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="block h-40 w-full sm:h-52 lg:h-72"
        >
          <path
            fill="currentColor"
            d="M0,300 L0,12 C110,0 195,44 305,120 C420,198 515,148 650,196 C795,246 910,272 1060,256 C1200,242 1315,280 1440,288 L1440,300 Z"
          />
        </svg>
      </div>

      {/* Isi utama About Me */}
      <div className="relative overflow-hidden bg-brand px-6 py-36 sm:py-44 md:px-12 lg:py-44">
        <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Blob kecil warna putih untuk foto */}
          <div className="flex justify-center">
            <div className="relative w-56 sm:w-64 md:w-72">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.memoji}
                alt={`Foto ${profile.name}`}
                className="sr-only"
              />
              <svg
                viewBox="0 0 479 467"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={`Foto ${profile.name}`}
                className="h-auto w-full drop-shadow-[0_14px_30px_rgba(16,34,47,0.18)]"
              >
                <title>{`Foto ${profile.name}`}</title>
                <defs>
                  <clipPath id="about-blob-clip">
                    <path d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z" />
                  </clipPath>
                </defs>

                <g clipPath="url(#about-blob-clip)">
                  <path
                    fill="#FFFFFF"
                    d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"
                  />
                  <image
                    href={profile.memoji}
                    x="24"
                    y="18"
                    width="430"
                    height="540"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </g>
              </svg>
            </div>
          </div>

          {/* Teks About Me */}
          <div className="text-center md:text-left">
            <SplitHeading
              text="about me"
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            />
            <ScrollTextReveal
              mode="scrub"
              text={profile.bio}
              scrubStartRatio={0.88}
              scrubEndRatio={0.35}
              className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg"
            />
          </div>
        </div>
      </div>

      {/* Lengkungan asimetris bawah — sisi kanan meleleh menembus masuk ke section Experience */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mb-24 -mt-px w-full overflow-hidden leading-none text-brand sm:-mb-32 lg:-mb-48"
      >
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="block h-40 w-full sm:h-52 lg:h-72"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,288 C1330,308 1245,256 1135,180 C1020,102 925,152 790,104 C645,54 530,28 380,44 C240,58 125,20 0,12 Z"
          />
        </svg>
      </div>
    </section>
  );
}
