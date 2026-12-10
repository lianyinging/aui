import "../styles/tokens.css";
import "./audio-waves.css";

const DEFAULT_HEIGHTS = [
  22, 28, 36, 30, 24, 32, 40, 34, 26, 38, 42, 30, 22, 28, 36, 44, 32, 24, 30, 38,
  34, 26, 40, 36, 28, 22, 32, 36,
];

export type AudioWavesProps = {
  className?: string;
  heights?: number[];
  active?: boolean;
};

export function AudioWaves({
  className = "",
  heights = DEFAULT_HEIGHTS,
  active = true,
}: AudioWavesProps) {
  return (
    <div className={["aui-audio-waves", className].filter(Boolean).join(" ")} aria-hidden={!active}>
      {heights.map((h, i) => (
        <span
          key={i}
          className="aui-audio-waves__bar"
          style={{
            height: `${h}px`,
            animationDuration: active ? `${0.8 + (i % 5) * 0.12}s` : undefined,
            animationDelay: active ? `${i * 0.04}s` : undefined,
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </div>
  );
}
