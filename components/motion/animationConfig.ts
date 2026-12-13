export const ANIMATION_CONFIG = {
  cursor: {
    dotSizePx: 8,
    blobSizePx: 36,
    dotLerp: 0.62, // kecepatan titik kecil mengikuti kursor
    blobLerp: 0.14, // lag halus blob besar mengikuti kursor
    scaleLerp: 0.18, // kecepatan perubahan ukuran saat hover
    stretchFactor: 0.042, // kekuatan stretch searah kecepatan gerak
    maxStretch: 0.72, // batas maksimum scaleX
    minSquash: 0.58, // batas minimum scaleY
    interactiveHoverScale: 1.75, // pembesaran saat hover tombol/link/carousel
    interactiveHoverOpacity: 1,
    projectHoverScale: 2.35, // pembesaran saat hover kartu project ("View")
    projectHoverOpacity: 1,
    defaultOpacity: 1,
    clickPulseScale: 0.72, // efek pulse/squash singkat saat klik
    rippleDurationMs: 460, // durasi ripple saat klik
  },
  textScroll: {
    wordStaggerMs: 30, // jeda antar kata saat muncul
    wordDurationMs: 620, // durasi animasi tiap kata/baris
    lineStaggerMs: 90, // jeda antar baris teks
    scrubLerp: 0.16, // kehalusan kata menyala mengikuti posisi scroll di About Me
    velocitySkewFactor: 0.032, // efek miring elastis halus saat scroll cepat
    maxVelocitySkewDeg: 2.0, // batas maksimum kemiringan teks
  },
  easings: {
    reveal: "cubic-bezier(0.22, 1, 0.36, 1)",
    spring: "cubic-bezier(0.34, 1.42, 0.64, 1)",
  },
} as const;
