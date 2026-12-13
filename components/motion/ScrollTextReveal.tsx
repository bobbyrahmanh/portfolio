"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ANIMATION_CONFIG } from "./animationConfig";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type ScrollTextMode = "words" | "scrub" | "block";

/**
 * Komponen animasi teks saat scroll:
 * - "words": tiap kata muncul bergantian dari balik mask (clip-up) + reaksi elastis terhadap kecepatan scroll
 * - "scrub": tiap kata menyala & naik secara real-time mengikuti posisi scroll (naik/turun) dengan lerp halus
 * - "block": satu baris/blok teks meluncur halus dari bawah dengan delay bertahap
 */
export default function ScrollTextReveal({
  text,
  children,
  mode = "words",
  as: Tag = "p",
  delayMs = 0,
  className = "",
  scrubStartRatio = 0.9,
  scrubEndRatio = 0.35,
}: {
  text?: string;
  children?: ReactNode;
  mode?: ScrollTextMode;
  as?: "p" | "div" | "span" | "h3" | "h4";
  delayMs?: number;
  className?: string;
  scrubStartRatio?: number;
  scrubEndRatio?: number;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [inView, setInView] = useState(false);

  const words = useMemo(() => (text ? text.trim().split(/\s+/) : []), [text]);

  // Trigger IntersectionObserver untuk mode "words" dan "block" (reaktif saat masuk/keluar layar)
  useEffect(() => {
    if (reducedMotion || mode === "scrub") {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
          // Reset halus hanya jika elemen kembali turun di bawah layar, agar bisa dinikmati lagi saat scroll turun
          setInView(false);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, mode]);

  // Mode "scrub": tiap kata diinterpolasi halus (lerp) mengikuti posisi scroll secara langsung
  useEffect(() => {
    if (reducedMotion || mode !== "scrub" || words.length === 0) return;

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId: number | null = null;

    const computeTarget = () => {
      const el = containerRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * scrubStartRatio;
      const endY = vh * scrubEndRatio;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      return Math.min(Math.max(raw, 0), 1);
    };

    const renderWords = (progress: number) => {
      const count = words.length;
      for (let i = 0; i < count; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const wStart = (i / count) * 0.78;
        const wEnd = wStart + 0.22;
        const wp = Math.min(Math.max((progress - wStart) / (wEnd - wStart), 0), 1);
        const opacity = 0.14 + wp * 0.86;
        const ty = (1 - wp) * 14;
        const scale = 0.95 + wp * 0.05;
        span.style.opacity = opacity.toFixed(3);
        span.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.002) {
        currentProgress = targetProgress;
        renderWords(currentProgress);
        rafId = null;
        return;
      }
      currentProgress += diff * ANIMATION_CONFIG.textScroll.scrubLerp;
      renderWords(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = computeTarget();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    targetProgress = computeTarget();
    currentProgress = targetProgress;
    renderWords(currentProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, mode, words, scrubStartRatio, scrubEndRatio]);

  // Efek velocity skew elastis ringan pada container teks saat pengguna sedang aktif scroll
  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    let lastY = window.scrollY;
    let currentSkew = 0;
    let targetSkew = 0;
    let rafId: number | null = null;
    let decayTimer: number | null = null;

    const stepSkew = () => {
      currentSkew += (targetSkew - currentSkew) * 0.18;
      if (Math.abs(currentSkew) < 0.02 && Math.abs(targetSkew) < 0.02) {
        el.style.transform = "";
        rafId = null;
        return;
      }
      el.style.transform = `skewY(${currentSkew.toFixed(2)}deg)`;
      rafId = window.requestAnimationFrame(stepSkew);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const rect = el.getBoundingClientRect();
      // Hanya aktifkan skew pada teks yang sedang berada di dalam viewport
      if (rect.bottom < -50 || rect.top > window.innerHeight + 50) {
        lastY = y;
        return;
      }

      const velocity = y - lastY;
      lastY = y;
      const maxSkew = ANIMATION_CONFIG.textScroll.maxVelocitySkewDeg;
      targetSkew = Math.max(
        -maxSkew,
        Math.min(maxSkew, velocity * ANIMATION_CONFIG.textScroll.velocitySkewFactor)
      );

      if (decayTimer !== null) window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        targetSkew = 0;
        if (rafId === null) rafId = window.requestAnimationFrame(stepSkew);
      }, 60);

      if (rafId === null) {
        rafId = window.requestAnimationFrame(stepSkew);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (decayTimer !== null) window.clearTimeout(decayTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return <Tag className={className}>{text ?? children}</Tag>;
  }

  if (mode === "block") {
    return (
      <Tag
        ref={(node: HTMLElement | null) => {
          containerRef.current = node;
        }}
        className={`will-change-transform ${className}`}
      >
        <span
          style={{
            transform: inView ? "translate3d(0, 0px, 0)" : "translate3d(0, 20px, 0)",
            opacity: inView ? 1 : 0,
            transitionProperty: "transform, opacity",
            transitionDuration: `${ANIMATION_CONFIG.textScroll.wordDurationMs}ms`,
            transitionTimingFunction: ANIMATION_CONFIG.easings.reveal,
            transitionDelay: `${delayMs}ms`,
          }}
          className="block will-change-[transform,opacity]"
        >
          {text ?? children}
        </span>
      </Tag>
    );
  }

  if (mode === "scrub") {
    return (
      <Tag
        ref={(node: HTMLElement | null) => {
          containerRef.current = node;
        }}
        aria-label={text}
        className={`will-change-transform ${className}`}
      >
        {words.map((word, idx) => (
          <span
            key={idx}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            aria-hidden="true"
            style={{ opacity: 0.14, transform: "translate3d(0, 14px, 0) scale(0.95)" }}
            className="inline-block origin-bottom will-change-[transform,opacity]"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    );
  }

  // Default: mode === "words" (staggered masked word-by-word slide up)
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        containerRef.current = node;
      }}
      aria-label={text}
      className={`will-change-transform ${className}`}
    >
      {words.map((word, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[2px]"
        >
          <span
            style={{
              transform: inView
                ? "translate3d(0, 0%, 0) rotateZ(0deg)"
                : "translate3d(0, 115%, 0) rotateZ(2deg)",
              opacity: inView ? 1 : 0,
              transitionProperty: "transform, opacity",
              transitionDuration: `${ANIMATION_CONFIG.textScroll.wordDurationMs}ms`,
              transitionTimingFunction: ANIMATION_CONFIG.easings.reveal,
              transitionDelay: `${delayMs + idx * ANIMATION_CONFIG.textScroll.wordStaggerMs}ms`,
            }}
            className="inline-block origin-bottom-left will-change-[transform,opacity]"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
