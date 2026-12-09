// Film palette, taken from the pitch deck (docs/pitch/SPILE-pitch-deck.pptx)
// and the app (PROJECT.md, "Look"). Role accents and risk colours keep their
// meaning: accents mark roles and progress, red/amber/green only mean risk.
export const P = {
  night: "#0c0f0c", // dark ground
  card: "#111311",
  mist: "#c5c8c1", // light ground
  paper: "#f3f5ef", // lines and type on dark
  dim: "#8e938b", // secondary lines and type
  cyan: "#5ac8fa", // Risk Manager
  violet: "#b48cff", // Regional Operator
  pink: "#ff7ab8", // Procurement
  red: "#ff3b30",
  amber: "#f5a623",
  green: "#2fd47a",
} as const;

// The deck's glow: teal through violet to pink, low on the frame.
export const glow = (strength = 1) =>
  `radial-gradient(120% 60% at 15% 110%, rgba(47,180,170,${0.28 * strength}), transparent 60%),` +
  `radial-gradient(90% 55% at 60% 115%, rgba(180,140,255,${0.22 * strength}), transparent 60%),` +
  `radial-gradient(80% 50% at 100% 105%, rgba(255,122,184,${0.2 * strength}), transparent 60%)`;
