import Marquee from "./Marquee";
import { profile } from "./data";

export default function About() {
  return (
    <section id="about" className="relative mt-10 bg-transparent text-white sm:mt-14">
      {/* Lengkungan abstrak atas */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            fill="#3F6FF2"
            d="M0,72 C190,130 380,8 610,48 C830,86 1010,12 1220,36 C1330,48 1395,72 1440,62 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      {/* Isi utama About Me */}
      <div className="relative overflow-hidden bg-brand px-6 py-20 sm:py-24 md:px-12 lg:py-32">
        <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Blob kecil warna putih untuk foto */}
          <div className="flex justify-center">
            <div className="relative w-56 sm:w-64 md:w-72">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo}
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

          {/* Teks About Me */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              about me
            </h2>
            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/90 sm:text-lg">
              {profile.bio}
            </p>
          </div>
        </div>
      </div>

      {/* Marquee Tech Stack di bagian bawah About Me */}
      <div className="bg-brand pb-2">
        <Marquee />
      </div>

      {/* Lengkungan abstrak bawah */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            fill="#3F6FF2"
            d="M0,0 L1440,0 L1440,56 C1250,115 1040,18 820,66 C590,116 340,16 140,74 C75,92 30,86 0,72 Z"
          />
        </svg>
      </div>
    </section>
  );
}
