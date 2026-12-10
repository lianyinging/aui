import "../styles/tokens.css";
import "./context-meter.css";

export type ContextMeterProps = {
  className?: string;
  title?: string;
  value?: number;
  usedLabel?: string;
  totalLabel?: string;
};

export function ContextMeter({
  className = "",
  title = "上下文",
  value = 68,
  usedLabel = "136k",
  totalLabel = "200k tokens",
}: ContextMeterProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={["aui-context-meter", className].filter(Boolean).join(" ")}>
      <div className="aui-context-meter__header">
        <span className="aui-context-meter__title">{title}</span>
        <span className="aui-context-meter__percent">{pct}%</span>
      </div>
      <div className="aui-context-meter__track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="aui-context-meter__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="aui-context-meter__meta">
        {usedLabel} / {totalLabel}
      </div>
    </div>
  );
}
