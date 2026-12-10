"use client";

import { useState } from "react";
import "../styles/tokens.css";
import "./reasoning-effort.css";

export type ReasoningLevel = "low" | "medium" | "high";

export type ReasoningEffortProps = {
  className?: string;
  label?: string;
  value?: ReasoningLevel;
  defaultValue?: ReasoningLevel;
  onChange?: (value: ReasoningLevel) => void;
  options?: { value: ReasoningLevel; label: string }[];
};

const DEFAULT_OPTIONS = [
  { value: "low" as const, label: "低" },
  { value: "medium" as const, label: "中" },
  { value: "high" as const, label: "高" },
];

export function ReasoningEffort({
  className = "",
  label = "推理强度",
  value,
  defaultValue = "medium",
  onChange,
  options = DEFAULT_OPTIONS,
}: ReasoningEffortProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  const setValue = (v: ReasoningLevel) => {
    onChange?.(v);
    if (value === undefined) setUncontrolled(v);
  };

  return (
    <div className={["aui-reasoning-effort", className].filter(Boolean).join(" ")}>
      <div className="aui-reasoning-effort__label">{label}</div>
      <div className="aui-reasoning-effort__group" role="radiogroup" aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={current === opt.value}
            className={[
              "aui-reasoning-effort__option",
              current === opt.value ? "aui-reasoning-effort__option--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => setValue(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
