"use client";

import { useState, type ReactNode } from "react";
import "../styles/tokens.css";
import "./thinking-reasoning.css";

export type ThinkingReasoningProps = {
  className?: string;
  label?: string;
  durationLabel?: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};

const DEFAULT_CHILDREN = (
  <>
    <p>正在阅读请求与当前选区，随后定位鉴权中间件中的 jwt.verify 调用。</p>
    <p>该校验未设置算法白名单，因此用 none 或弱算法签名的令牌也可能被接受。</p>
  </>
);

export function ThinkingReasoning({
  className = "",
  label = "已思考",
  durationLabel = "5 秒",
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  children = DEFAULT_CHILDREN,
}: ThinkingReasoningProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = (v: boolean) => {
    onOpenChange?.(v);
    if (openProp === undefined) setUncontrolled(v);
  };

  return (
    <div className={["aui-thinking-reasoning", className].filter(Boolean).join(" ")}>
      <button
        type="button"
        className="aui-thinking-reasoning__header"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="aui-thinking-reasoning__label">{label}</span>
        <span>{durationLabel}</span>
        <svg
          viewBox="0 0 24 24"
          width="12"
          height="12"
          className={[
            "aui-thinking-reasoning__chevron",
            open ? "aui-thinking-reasoning__chevron--open" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden
        >
          <path
            d="m4.5 15.75 7.5-7.5 7.5 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && <div className="aui-thinking-reasoning__body">{children}</div>}
    </div>
  );
}
