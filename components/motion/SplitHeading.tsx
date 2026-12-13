"use client";

import { useEffect, useRef, useState } from "react";
import { ANIMATION_CONFIG } from "./animationConfig";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

export default function SplitHeading({
  text,
  id,
  className = "",
}: {
  text: string;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
          // Reset jika pengguna scroll jauh kembali ke atas, sehingga saat turun lagi animasi judul tetap hidup
          setVisible(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Parallax vertikal tipis + reaksi elastis pada heading saat aktif di-scroll
  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    let rafId: number | null = null;
    const updateParallax = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh / 2); // -1 .. 1
      const shiftY = centerOffset * 8;
      el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <h2 id={id} className={className}>
        {text}
      </h2>
    );
  }

  return (
    <h2 ref={ref} id={id} aria-label={text} className={`will-change-transform ${className}`}>
      {text.split("").map((char, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-1 align-bottom"
        >
          <span
            style={{
              transitionDelay: `${idx * 30}ms`,
              transitionDuration: "680ms",
              transitionTimingFunction: ANIMATION_CONFIG.easings.spring,
              transform: visible
                ? "translate3d(0, 0%, 0) rotateZ(0deg) scale(1)"
                : "translate3d(0, 120%, 0) rotateZ(5deg) scale(0.9)",
              opacity: visible ? 1 : 0,
            }}
            className="inline-block origin-bottom-left transition-[transform,opacity] will-change-[transform,opacity]"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </h2>
  );
}
