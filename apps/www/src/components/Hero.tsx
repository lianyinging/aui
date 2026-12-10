import Link from "next/link";
import type { ReactNode } from "react";

function FrameworkIcon({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="group relative inline-flex size-8 items-center justify-center rounded-full bg-ab-accent-soft text-ab-accent">
      <span className="sr-only">{label}</span>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[calc(100%+4px)] left-1/2 z-[5] -translate-x-1/2 translate-y-0.5 rounded-md bg-[rgba(29,29,29,0.6)] px-2 py-[5px] text-[11px] leading-none font-medium whitespace-nowrap text-white/90 opacity-0 transition-[opacity,transform] duration-150 ease-[var(--ease-ab-smooth)] group-hover:translate-y-0 group-hover:opacity-100"
      >
        {label}
      </span>
    </li>
  );
}

export function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-160px)] max-w-[820px] flex-col items-center justify-center px-6 py-24 text-center">
      <ul className="mb-6 flex list-none items-center justify-center gap-2 p-0" aria-label="支持 React 与 Vue">
        <FrameworkIcon label="React">
          <svg className="size-4" viewBox="-11.5 -10.23174 23 20.46348" fill="none" aria-hidden>
            <circle r="2.05" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </FrameworkIcon>
        <FrameworkIcon label="Vue">
          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M24 1.61H14.06L12 5.16 9.94 1.61H0L12 22.39ZM12 14.08 5.16 2.23H9.59L12 6.41l2.41-4.18h4.43Z" />
          </svg>
        </FrameworkIcon>
      </ul>

      <h1 className="text-[clamp(40px,7vw,72px)] leading-[1.04] font-medium tracking-[-0.03em] text-ab-text">
        面向 AI 智能体
        <br />
        <span className="text-ab-subtle">的 UI 组件</span>
      </h1>

      <p className="mt-5 max-w-[540px] text-[17px] leading-[1.55] text-ab-subtle">
        精心打磨的可复制粘贴模块，覆盖智能体对话中的一切展示：思考状态、工具调用、流式文本、表格等。
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/components"
          className="inline-flex rounded-full bg-ab-accent px-5 py-2.5 text-sm font-medium text-ab-on-accent transition-colors hover:bg-ab-accent-hover"
        >
          浏览组件
        </Link>
        <Link
          href="/components/getting-started"
          className="inline-flex rounded-full bg-ab-accent-soft px-5 py-2.5 text-sm font-medium text-ab-text transition-colors hover:bg-[#e6e8ec]"
        >
          快速开始
        </Link>
      </div>
    </section>
  );
}
