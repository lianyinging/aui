import "../styles/tokens.css";
import "./image-generation.css";

export type ImageGenerationProps = {
  className?: string;
  label?: string;
  sizeLabel?: string;
};

export function ImageGeneration({
  className = "",
  label = "生成中…",
  sizeLabel = "1024 × 1024",
}: ImageGenerationProps) {
  return (
    <div className={["aui-image-gen", className].filter(Boolean).join(" ")}>
      <div className="aui-image-gen__canvas">
        <div className="aui-image-gen__grid">
          {Array.from({ length: 64 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <div className="aui-image-gen__meta">
        <span>{label}</span>
        <span>{sizeLabel}</span>
      </div>
    </div>
  );
}
