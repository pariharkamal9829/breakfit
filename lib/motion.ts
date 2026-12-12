// Motion token system — BreakFit
// Import from here. Never hardcode easing or duration values anywhere else.

export const ease = {
  outExpo:   [0.16, 1, 0.3, 1] as const,     // primary — all reveals, entrances
  inOutSoft: [0.4, 0, 0.2, 1] as const,      // micro — hover, toggles
  outBack:   [0.34, 1.56, 0.64, 1] as const, // special — success states ONLY
}

export const dur = {
  instant: 0.08,  // button press feedback
  fast:    0.15,  // hover, tooltip
  medium:  0.3,   // modal, dropdown
  slow:    0.6,   // scroll reveal
  enter:   0.8,   // hero entrance
}

// Standard scroll reveal — y:24 upward, opacity 0→1
export const revealVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.slow, ease: ease.outExpo },
  },
} as const

// Stagger container — wraps siblings to stagger their reveal
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,  // max 0.12
      delayChildren: 0.1,
    },
  },
} as const

// Modal / sheet entry
export const modalVariants = {
  overlay: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { duration: dur.medium } },
    exit:    { opacity: 0, transition: { duration: dur.medium } },
  },
  panel: {
    hidden:  { opacity: 0, scale: 0.96, y: 8 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: dur.medium, ease: ease.outExpo } },
    exit:    { opacity: 0, scale: 0.96, y: 8, transition: { duration: dur.medium, ease: ease.outExpo } },
  },
} as const

// Success state — only valid use of outBack
export const successVariants = {
  hidden:  { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: ease.outBack } },
} as const

// Button micro-interaction
export const buttonMotion = {
  whileHover: { scale: 1.015 },
  whileTap:   { scale: 0.98 },
  transition: { duration: dur.fast, ease: ease.inOutSoft },
} as const

// Card hover — translateY only, no glow
export const cardMotion = {
  whileHover: { y: -4 },
  transition: { duration: dur.medium, ease: ease.outExpo },
} as const
