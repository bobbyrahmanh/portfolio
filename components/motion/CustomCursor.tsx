"use client";

import { useEffect, useRef, useState } from "react";
import { ANIMATION_CONFIG } from "./animationConfig";
import { useFinePointer, usePrefersReducedMotion } from "./usePrefersReducedMotion";

type HoverMode = "default" | "interactive" | "project";

export default function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const enabled = finePointer && !reducedMotion;

  const dotRef = useRef<HTMLDivElement | null>(null);
  const invertBlobRef = useRef<HTMLDivElement | null>(null);
  const colorBlobRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);

  const [brandColor, setBrandColor] = useState("var(--color-brand)");

  useEffect(() => {
    if (!enabled) return;

    // Ambil warna biru langsung dari CSS variable stylesheet yang sudah ada
    const computed = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-brand")
      .trim();
    if (computed) {
      setBrandColor(computed);
    }

    const cfg = ANIMATION_CONFIG.cursor;

    const state = {
      mouseX: window.innerWidth / 2,
      mouseY: window.innerHeight / 2,
      dotX: window.innerWidth / 2,
      dotY: window.innerHeight / 2,
      blobX: window.innerWidth / 2,
      blobY: window.innerHeight / 2,
      angle: 0,
      currentScale: 1,
      targetScale: 1,
      currentOpacity: cfg.defaultOpacity as number,
      targetOpacity: cfg.defaultOpacity as number,
      clickPulse: 1,
      visible: false,
      mode: "default" as HoverMode,
    };

    const detectMode = (target: EventTarget | null): HoverMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest('[data-cursor="project"]')) return "project";
      if (
        target.closest(
          'a, button, [role="tab"], input, textarea, select, label, [data-cursor="interactive"]'
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const updateModeTargets = (mode: HoverMode) => {
      state.mode = mode;
      if (mode === "project") {
        state.targetScale = cfg.projectHoverScale;
        state.targetOpacity = cfg.projectHoverOpacity;
      } else if (mode === "interactive") {
        state.targetScale = cfg.interactiveHoverScale;
        state.targetOpacity = cfg.interactiveHoverOpacity;
      } else {
        state.targetScale = 1;
        state.targetOpacity = cfg.defaultOpacity;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      state.mouseX = e.clientX;
      state.mouseY = e.clientY;
      if (!state.visible) {
        state.visible = true;
        state.dotX = e.clientX;
        state.dotY = e.clientY;
        state.blobX = e.clientX;
        state.blobY = e.clientY;
      }
      updateModeTargets(detectMode(e.target));
    };

    const onPointerDown = (e: PointerEvent) => {
      state.clickPulse = cfg.clickPulseScale;

      const ripple = rippleRef.current;
      if (ripple) {
        const half = cfg.blobSizePx / 2;
        ripple.getAnimations().forEach((a) => a.cancel());
        ripple.animate(
          [
            {
              transform: `translate3d(${e.clientX - half}px, ${e.clientY - half}px, 0) scale(0.6)`,
              opacity: 0.55,
            },
            {
              transform: `translate3d(${e.clientX - half}px, ${e.clientY - half}px, 0) scale(2.4)`,
              opacity: 0,
            },
          ],
          {
            duration: cfg.rippleDurationMs,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          }
        );
      }
    };

    const onPointerLeaveWindow = () => {
      state.visible = false;
    };

    let rafId = 0;
    const tick = () => {
      state.dotX += (state.mouseX - state.dotX) * cfg.dotLerp;
      state.dotY += (state.mouseY - state.dotY) * cfg.dotLerp;

      const prevBlobX = state.blobX;
      const prevBlobY = state.blobY;
      state.blobX += (state.mouseX - state.blobX) * cfg.blobLerp;
      state.blobY += (state.mouseY - state.blobY) * cfg.blobLerp;

      const vx = state.blobX - prevBlobX;
      const vy = state.blobY - prevBlobY;
      const speed = Math.hypot(vx, vy);

      if (speed > 0.35) {
        state.angle = Math.atan2(vy, vx) * (180 / Math.PI);
      }

      const stretchMultiplier = state.mode === "project" ? 0.35 : 1;
      const stretch = Math.min(
        speed * cfg.stretchFactor * stretchMultiplier,
        cfg.maxStretch
      );
      const squash = Math.max(1 - stretch * 0.52, cfg.minSquash);

      state.currentScale += (state.targetScale - state.currentScale) * cfg.scaleLerp;
      state.currentOpacity += (state.targetOpacity - state.currentOpacity) * cfg.scaleLerp;
      state.clickPulse += (1 - state.clickPulse) * 0.22;

      const finalScaleX = (1 + stretch) * state.currentScale * state.clickPulse;
      const finalScaleY = squash * state.currentScale * state.clickPulse;

      const dotEl = dotRef.current;
      const invertEl = invertBlobRef.current;
      const colorEl = colorBlobRef.current;
      const labelEl = labelRef.current;

      const blobHalf = cfg.blobSizePx / 2;
      const blobTransform = `translate3d(${state.blobX - blobHalf}px, ${state.blobY - blobHalf}px, 0) rotate(${state.angle}deg) scale(${finalScaleX}, ${finalScaleY})`;
      const isProject = state.mode === "project";

      if (dotEl) {
        const dotHalf = cfg.dotSizePx / 2;
        const dotScale = isProject ? 0 : state.mode === "interactive" ? 0.65 : 1;
        dotEl.style.transform = `translate3d(${state.dotX - dotHalf}px, ${state.dotY - dotHalf}px, 0) scale(${dotScale})`;
        dotEl.style.opacity = state.visible ? (isProject ? "0" : "1") : "0";
      }

      // Layer 1 (mix-blend-mode: difference dengan putih): membalik teks gelap (#10222F) -> putih terang,
      // dan latar putih/#EAEFFD -> gelap agar Layer 2 (lighten dengan --color-brand) menghasilkan biru murni #3F6FF2
      if (invertEl) {
        invertEl.style.transform = blobTransform;
        invertEl.style.opacity = state.visible && !isProject ? "1" : "0";
      }

      // Layer 2 (mix-blend-mode: lighten saat biasa, normal saat mode "View" di kartu project)
      if (colorEl) {
        colorEl.style.transform = blobTransform;
        colorEl.style.opacity = state.visible ? String(state.currentOpacity) : "0";
        colorEl.style.mixBlendMode = isProject ? "normal" : "lighten";
      }

      if (labelEl) {
        const invScaleX = 1 / Math.max(finalScaleX, 0.2);
        const invScaleY = 1 / Math.max(finalScaleY, 0.2);
        labelEl.style.transform = `scale(${invScaleX * 1.15}, ${invScaleY * 1.15}) rotate(${-state.angle}deg)`;
        labelEl.style.opacity = isProject && state.visible ? "1" : "0";
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const { dotSizePx, blobSizePx } = ANIMATION_CONFIG.cursor;

  // Catatan: Dirender langsung sebagai sibling fixed (tanpa wrapper z-index) agar
  // mix-blend-mode menyatu langsung dengan teks halaman di belakangnya.
  return (
    <>
      {/* Ring Ripple saat Klik */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        style={{
          width: blobSizePx,
          height: blobSizePx,
          borderColor: brandColor,
          opacity: 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9996] rounded-full border-2 will-change-[transform,opacity]"
      />

      {/* Layer 1: Inversi teks gelap menjadi putih di bawah area blob */}
      <div
        ref={invertBlobRef}
        aria-hidden="true"
        style={{
          width: blobSizePx,
          height: blobSizePx,
          backgroundColor: "#FFFFFF",
          mixBlendMode: "difference",
          opacity: 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9997] rounded-full will-change-[transform,opacity]"
      />

      {/* Layer 2: Warna biru utama (--color-brand) yang menjaga blob tetap biru solid & teks di dalamnya tetap putih */}
      <div
        ref={colorBlobRef}
        aria-hidden="true"
        style={{
          width: blobSizePx,
          height: blobSizePx,
          backgroundColor: brandColor,
          mixBlendMode: "lighten",
          opacity: 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full will-change-[transform,opacity]"
      >
        <span
          ref={labelRef}
          style={{ opacity: 0 }}
          className="select-none text-[10px] font-semibold tracking-wide text-white transition-opacity duration-150 will-change-[transform,opacity]"
        >
          View
        </span>
      </div>

      {/* Titik Kecil Instan */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          width: dotSizePx,
          height: dotSizePx,
          backgroundColor: brandColor,
          opacity: 0,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full will-change-[transform,opacity]"
      />
    </>
  );
}
