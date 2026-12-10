import type { CSSProperties } from "react";
import "../styles/tokens.css";
import "./orbs.css";

export const ORB_VARIANTS = [
  "dots", "ring", "pulse", "bars", "spin", "arc", "grid", "bloom", "dash",
  "orbit", "wave", "square", "tri", "hex", "spark", "coil", "scan", "glow",
  "tick", "fade", "cross", "petal", "ladder", "radar", "atom",
] as const;

export type OrbVariant = (typeof ORB_VARIANTS)[number];

export type OrbProps = {
  className?: string;
  variant?: OrbVariant;
  style?: CSSProperties;
};

export function Orb({ className = "", variant = "dots", style }: OrbProps) {
  return (
    <span className={["aui-orb", className].filter(Boolean).join(" ")} style={style} aria-hidden>
      <OrbGlyph variant={variant} />
    </span>
  );
}

function OrbGlyph({ variant }: { variant: OrbVariant }) {
  switch (variant) {
    case "dots":
      return (
        <span className="aui-orb__dots">
          {[0, 1, 2].map((n) => (
            <span key={n} className="aui-orb__dot" style={{ animationDelay: `${n * 0.15}s` }} />
          ))}
        </span>
      );
    case "ring":
      return <span className="aui-orb__ring" />;
    case "pulse":
      return <span className="aui-orb__pulse" />;
    case "bars":
      return (
        <span className="aui-orb__bars">
          {[0.4, 1, 0.65, 0.85].map((h, n) => (
            <span key={n} className="aui-orb__bar" style={{ height: `${h * 100}%`, animationDelay: `${n * 0.1}s` }} />
          ))}
        </span>
      );
    case "spin":
      return <span className="aui-orb__spin-box" />;
    case "arc":
      return (
        <span className="aui-orb__arc">
          <span className="aui-orb__arc-track" />
          <span className="aui-orb__arc-spin" />
        </span>
      );
    case "grid":
      return (
        <span className="aui-orb__grid">
          {Array.from({ length: 4 }).map((_, n) => (
            <span key={n} className="aui-orb__grid-cell" style={{ animationDelay: `${n * 0.12}s` }} />
          ))}
        </span>
      );
    case "bloom":
      return (
        <span className="aui-orb__bloom">
          <span className="aui-orb__bloom-ring" />
          <span className="aui-orb__bloom-core" />
        </span>
      );
    case "dash":
      return (
        <span className="aui-orb__dash">
          {[0, 1, 2].map((n) => (
            <span key={n} className="aui-orb__dash-item" style={{ animationDelay: `${n * 0.15}s` }} />
          ))}
        </span>
      );
    case "orbit":
      return (
        <span className="aui-orb__orbit">
          <span className="aui-orb__orbit-core" />
          <span className="aui-orb__orbit-spin">
            <span className="aui-orb__orbit-dot" />
          </span>
        </span>
      );
    case "wave":
      return (
        <span className="aui-orb__wave">
          {[0.5, 1, 0.7, 0.9, 0.55].map((h, n) => (
            <span key={n} className="aui-orb__wave-bar" style={{ height: `${h * 100}%`, animationDelay: `${n * 0.08}s` }} />
          ))}
        </span>
      );
    case "square":
      return <span className="aui-orb__square" />;
    case "tri":
      return <span className="aui-orb__tri" />;
    case "hex":
      return <span className="aui-orb__hex" />;
    case "spark":
      return (
        <span className="aui-orb__spark">
          <span style={{ left: "50%", top: 0, width: 1.5, height: 6, transform: "translateX(-50%)" }} />
          <span style={{ left: "50%", bottom: 0, width: 1.5, height: 6, transform: "translateX(-50%)" }} />
          <span style={{ left: 0, top: "50%", width: 6, height: 1.5, transform: "translateY(-50%)" }} />
          <span style={{ right: 0, top: "50%", width: 6, height: 1.5, transform: "translateY(-50%)" }} />
        </span>
      );
    case "coil":
      return <span className="aui-orb__coil" />;
    case "scan":
      return (
        <span className="aui-orb__scan">
          <span className="aui-orb__scan-line" />
        </span>
      );
    case "glow":
      return <span className="aui-orb__glow" />;
    case "tick":
      return <span className="aui-orb__tick">…</span>;
    case "fade":
      return (
        <span className="aui-orb__fade">
          {[0.9, 0.55, 0.25].map((o, n) => (
            <span key={n} className="aui-orb__fade-dot" style={{ opacity: o }} />
          ))}
        </span>
      );
    case "cross":
      return <span className="aui-orb__cross" />;
    case "petal":
      return (
        <span className="aui-orb__petal">
          {[0, 60, 120].map((deg) => (
            <span key={deg} style={{ transform: `rotate(${deg}deg)` }} />
          ))}
        </span>
      );
    case "ladder":
      return (
        <span className="aui-orb__ladder">
          {[14, 10, 6].map((w, n) => (
            <span key={n} style={{ width: w, animationDelay: `${n * 0.1}s` }} />
          ))}
        </span>
      );
    case "radar":
      return (
        <span className="aui-orb__radar">
          <span className="aui-orb__radar-arm" />
        </span>
      );
    default:
      return (
        <span className="aui-orb__atom">
          <span className="aui-orb__atom-core" />
          <span className="aui-orb__atom-ring" />
        </span>
      );
  }
}

export type OrbsProps = { className?: string; variants?: readonly OrbVariant[] };

export function Orbs({ className = "", variants = ORB_VARIANTS }: OrbsProps) {
  return (
    <div className={["aui-orbs", className].filter(Boolean).join(" ")} aria-label="状态光球变体">
      {variants.map((v) => (
        <Orb key={v} variant={v} />
      ))}
    </div>
  );
}
