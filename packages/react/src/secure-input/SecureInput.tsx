"use client";

import { useState, type ChangeEvent } from "react";
import "../styles/tokens.css";
import "./secure-input.css";

export type SecureInputProps = {
  className?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  revealLabel?: string;
  hideLabel?: string;
};

export function SecureInput({
  className = "",
  value,
  defaultValue = "",
  onChange,
  placeholder = "••••••••••••",
  revealLabel = "显示",
  hideLabel = "隐藏",
}: SecureInputProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [revealed, setRevealed] = useState(false);
  const current = value ?? uncontrolled;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
    if (value === undefined) setUncontrolled(e.target.value);
  };

  return (
    <div className={["aui-secure-input", className].filter(Boolean).join(" ")}>
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        className="aui-secure-input__icon"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
      <input
        className="aui-secure-input__field"
        type={revealed ? "text" : "password"}
        value={current}
        onChange={handleChange}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
      />
      <button
        type="button"
        className="aui-secure-input__toggle"
        onClick={() => setRevealed((v) => !v)}
      >
        {revealed ? hideLabel : revealLabel}
      </button>
    </div>
  );
}
