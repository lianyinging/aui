
export const ORB_VARIANTS = [
  "dots", "ring", "pulse", "bars", "spin", "arc", "grid", "bloom", "dash",
  "orbit", "wave", "square", "tri", "hex", "spark", "coil", "scan", "glow",
  "tick", "fade", "cross", "petal", "ladder", "radar", "atom",
] as const;

export type OrbVariant = (typeof ORB_VARIANTS)[number];
