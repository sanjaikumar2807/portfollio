/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║         MASTER ANIMATION SYSTEM — Portfolio             ║
 * ║  Cinematic, GPU-accelerated scroll-triggered variants   ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * Rules:
 *  - Only animate: opacity, transform (translate, scale, rotate)
 *  - Never animate: width, height, padding, margin, color (layout thrash)
 *  - All viewport: { once: true, amount: 0.1 } for early trigger
 */

// ─────────────────────────────────────────────────────────────
// SHARED EASING CURVES
// ─────────────────────────────────────────────────────────────
export const EASE_OUT_EXPO   = [0.16, 1, 0.3, 1];
export const EASE_SPRING     = [0.215, 0.61, 0.355, 1];
export const EASE_CINEMATIC  = [0.22, 1, 0.36, 1];
export const EASE_BACK       = [0.34, 1.56, 0.64, 1];

// ─────────────────────────────────────────────────────────────
// SHARED VIEWPORT CONFIG
// ─────────────────────────────────────────────────────────────
export const VIEWPORT_ONCE = { once: true, amount: 0.08 };

// ─────────────────────────────────────────────────────────────
// SECTION TITLE — Glitch + Slide reveal
// Number pops in, subtitle expands letter-spacing, title rises
// ─────────────────────────────────────────────────────────────
export const sectionNumberVariants = {
  hidden:  { opacity: 0, y: -24, scale: 0.7 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.55, ease: EASE_BACK },
  },
};

export const sectionSubtitleVariants = {
  hidden:  { opacity: 0, letterSpacing: "0.5em" },
  visible: {
    opacity: 1, letterSpacing: "0.25em",
    transition: { duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO },
  },
};

export const sectionTitleVariants = {
  hidden:  { opacity: 0, y: 48, skewY: 3 },
  visible: {
    opacity: 1, y: 0, skewY: 0,
    transition: { duration: 0.7, delay: 0.18, ease: EASE_CINEMATIC },
  },
};

export const sectionUnderlineVariants = {
  hidden:  { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1, opacity: 1,
    transition: { duration: 0.5, delay: 0.35, ease: EASE_OUT_EXPO },
  },
};

// ─────────────────────────────────────────────────────────────
// ABOUT SECTION — Curtain split reveal
// Left panel slides from left, right panel slides from right
// ─────────────────────────────────────────────────────────────
export const aboutLeftVariants = {
  hidden:  { opacity: 0, x: -70, rotateY: -8 },
  visible: {
    opacity: 1, x: 0, rotateY: 0,
    transition: { duration: 0.75, ease: EASE_CINEMATIC },
  },
};

export const aboutRightVariants = {
  hidden:  { opacity: 0, x: 70, rotateY: 8 },
  visible: {
    opacity: 1, x: 0, rotateY: 0,
    transition: { duration: 0.75, delay: 0.12, ease: EASE_CINEMATIC },
  },
};

export const eduCardVariants = {
  hidden:  { opacity: 0, x: 40, scaleX: 0.96 },
  visible: (i) => ({
    opacity: 1, x: 0, scaleX: 1,
    transition: { delay: 0.2 + i * 0.1, duration: 0.55, ease: EASE_OUT_EXPO },
  }),
};

export const statBadgeVariants = {
  hidden:  { opacity: 0, scale: 0.6, y: 20 },
  visible: (i) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { delay: 0.45 + i * 0.12, duration: 0.5, ease: EASE_BACK },
  }),
};

// ─────────────────────────────────────────────────────────────
// SKILLS SECTION — Orbit-pop stagger
// Each skill orb pops in with scale + rotation burst
// ─────────────────────────────────────────────────────────────
export const skillOrbVariants = {
  hidden:  { opacity: 0, scale: 0.3, y: 24, rotate: -15 },
  visible: (i) => ({
    opacity: 1, scale: 1, y: 0, rotate: 0,
    transition: {
      delay: i * 0.045,
      duration: 0.55,
      ease: EASE_BACK,
    },
  }),
};

// ─────────────────────────────────────────────────────────────
// PROJECTS SECTION — 3D Perspective flip-in
// Cards flip up from a tilted angle
// ─────────────────────────────────────────────────────────────
export const projectCardVariants = {
  hidden:  { opacity: 0, y: 80, rotateX: 18, scale: 0.92 },
  visible: (i) => ({
    opacity: 1, y: 0, rotateX: 0, scale: 1,
    transition: {
      delay: i * 0.18,
      duration: 0.75,
      ease: EASE_CINEMATIC,
    },
  }),
};

// ─────────────────────────────────────────────────────────────
// CONTACT SECTION — Signal wave reveal
// Info panel zooms in from bottom, form slides up with fade
// ─────────────────────────────────────────────────────────────
export const contactLeftVariants = {
  hidden:  { opacity: 0, y: 60, scale: 0.96 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

export const contactRightVariants = {
  hidden:  { opacity: 0, y: 80, scale: 0.94 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO },
  },
};

export const contactRowVariants = {
  hidden:  { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: 0.3 + i * 0.08, duration: 0.45, ease: EASE_OUT_EXPO },
  }),
};

// ─────────────────────────────────────────────────────────────
// HERO SECTION — Cinematic entrance stagger
// ─────────────────────────────────────────────────────────────
export const heroTagVariants = {
  hidden:  { opacity: 0, y: -16, scale: 0.9 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { delay: 0.15, duration: 0.55, ease: EASE_BACK },
  },
};

export const heroWordVariants = {
  hidden:  { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.16 + 0.3, duration: 0.6, ease: EASE_CINEMATIC },
  }),
};

export const heroRoleVariants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1, scale: 1,
    transition: { delay: 1.1, duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

export const heroCTAVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1, y: 0,
    transition: { delay: 1.6, duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

export const heroPhotoVariants = {
  hidden:  { opacity: 0, scale: 0.75, rotate: -6 },
  visible: {
    opacity: 1, scale: 1, rotate: 0,
    transition: { delay: 0.5, duration: 1.0, ease: EASE_CINEMATIC },
  },
};

// ─────────────────────────────────────────────────────────────
// FOOTER — Subtle fade up
// ─────────────────────────────────────────────────────────────
export const footerVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};
