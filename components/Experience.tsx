"use client";

import { useState } from "react";
import {
  certifications,
  experiences,
  type Certification,
  type Experience,
} from "./data";
import ScrollTextReveal from "./motion/ScrollTextReveal";
import SplitHeading from "./motion/SplitHeading";

function OrgBadge({
  org,
  logo,
  logoFit = "cover",
}: {
  org: string;
  logo?: string;
  logoFit?: "cover" | "contain";
}) {
  const [imgError, setImgError] = useState(false);

  const initials = org
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#10222F]/12 bg-white shadow-sm sm:h-14 sm:w-14">
      {logo && !imgError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={`Logo ${org}`}
          onError={() => setImgError(true)}
          className={
            logoFit === "contain"
              ? "h-full w-full object-contain p-2"
              : "h-full w-full rounded-full object-cover"
          }
        />
      ) : (
        <span className="text-xs font-bold tracking-tight text-[#10222F] sm:text-sm">
          {initials || "EX"}
        </span>
      )}
    </div>
  );
}

function RoleItem({
  period,
  title,
  description,
}: {
  period: string;
  title: string;
  description: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <ScrollTextReveal as="div" mode="block" delayMs={80} className="mt-2.5 first:mt-1.5">
      <p className="text-xs font-normal text-[#10222F]/50">
        {period}
      </p>
      <h4 className="mt-0.5 text-xs font-semibold text-[#10222F] sm:text-sm">
        {title}
      </h4>
      <p
        className={`mt-1 text-xs font-light leading-relaxed text-[#10222F]/70 sm:text-[13px] ${
          expanded ? "" : "line-clamp-1"
        }`}
      >
        {description}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-1 text-xs font-medium text-[#10222F] transition-colors hover:text-[#3F6FF2]"
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </ScrollTextReveal>
  );
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 px-4 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="max-w-2xl">
          {/* Judul Section */}
          <SplitHeading
            id="experience-heading"
            text="Experience"
            className="mb-10 text-3xl font-bold tracking-tight text-[#10222F] sm:mb-12 sm:text-4xl lg:text-[2.75rem]"
          />

          {/* Timeline langsung tanpa kartu putih — tetap rata kiri, lebar kanan dipersempit */}
          <div className="relative">
          {/* Garis vertikal tipis melewati tengah setiap logo bulat */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-6 top-0 w-px bg-[#10222F]/12 sm:left-7"
          />

          <ol className="space-y-0">
            {experiences.map((exp: Experience, index: number) => {
              const isLast = index === experiences.length - 1;
              return (
                <li
                  key={exp.org + index}
                  className="relative flex items-start gap-5 sm:gap-7"
                >
                  {/* Badge Logo Bulat di Kiri */}
                  <div className="pt-1">
                    <OrgBadge org={exp.org} logo={exp.logo} logoFit={exp.logoFit} />
                  </div>

                  {/* Konten Organisasi & Daftar Peran */}
                  <div
                    className={`min-w-0 flex-1 ${
                      isLast
                        ? "pb-2"
                        : "mb-8 border-b border-dashed border-[#10222F]/15 pb-8"
                    }`}
                  >
                    <ScrollTextReveal
                      as="h3"
                      mode="words"
                      text={exp.org}
                      className="text-base font-bold tracking-tight text-[#10222F] sm:text-lg"
                    />

                    <div className="space-y-5">
                      {exp.roles.map((role, rIdx) => (
                        <RoleItem
                          key={role.title + role.period + rIdx}
                          period={role.period}
                          title={role.title}
                          description={role.description}
                        />
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
            </ol>
          </div>

          {/* Certification Subsection */}
          <div id="certification" className="mt-16 sm:mt-20">
            <SplitHeading
              id="certification-heading"
              text="Certification"
              className="mb-8 text-3xl font-bold tracking-tight text-[#10222F] sm:mb-10 sm:text-4xl lg:text-[2.75rem]"
            />

            <ol className="space-y-6">
              {certifications.map((cert: Certification, index: number) => {
                const isLast = index === certifications.length - 1;
                return (
                  <li
                    key={cert.name + index}
                    className="relative flex items-start gap-5 sm:gap-7"
                  >
                    <div className="pt-0.5">
                      <OrgBadge
                        org={cert.issuer}
                        logo={cert.logo}
                        logoFit={cert.logoFit ?? "contain"}
                      />
                    </div>

                    <ScrollTextReveal
                      as="div"
                      mode="block"
                      delayMs={index * 90}
                      className={`min-w-0 flex-1 ${
                        isLast
                          ? "pb-2"
                          : "border-b border-dashed border-[#10222F]/15 pb-6"
                      }`}
                    >
                      <ScrollTextReveal
                        as="h3"
                        mode="words"
                        text={cert.name}
                        className="text-base font-bold tracking-tight text-[#10222F] sm:text-lg"
                      />
                      <p className="mt-0.5 text-xs font-medium text-[#10222F]/75 sm:text-sm">
                        {cert.issuer}
                      </p>
                      <p className="mt-1 text-xs font-normal text-[#10222F]/50">
                        {cert.period}
                      </p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#3F6FF2] transition-opacity hover:underline"
                        >
                          Show credential ↗
                        </a>
                      )}
                    </ScrollTextReveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
