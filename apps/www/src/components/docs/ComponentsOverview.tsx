"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATALOG } from "@/data/components";
import { OverviewCard } from "./OverviewCard";
import "./docs.css";

export function ComponentsOverview() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const sections = CATALOG.filter((section) => section.id !== "layout");
    const q = query.trim().toLowerCase();
    if (!q) return sections;

    return sections
      .map((section) => ({
        ...section,
        components: section.components.filter((c) => {
          const hay = `${c.enName} ${c.name} ${c.description} ${c.category} ${c.slug}`.toLowerCase();
          return hay.includes(q);
        }),
      }))
      .filter((section) => section.components.length > 0);
  }, [query]);

  const total = filtered.reduce((sum, s) => sum + s.components.length, 0);

  return (
    <div className="min-w-0 flex-1 pb-16">
      <h1 className="text-[clamp(28px,4vw,36px)] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
        总览
      </h1>
      <p className="mt-3 max-w-[720px] text-[15px] leading-relaxed text-[#595959]">
        AUI 按 RICH 落地阶段归类：会话容器、唤醒、表达（输入 / 语音）、确认（过程 / 审批）、反馈（操作 /
        结果）。目录中全部组件均已纳入{" "}
        <code className="aui-docs-code-inline">@aui/react</code>
        ，可通过 npm 安装使用。
      </p>
      <p className="mt-2 text-[13px] text-[#8c8c8c]">
        先看{" "}
        <Link href="/components/getting-started" className="aui-docs-link">
          快速开始
        </Link>
        {" / "}
        <Link href="/components/installation" className="aui-docs-link">
          安装
        </Link>
      </p>

      <div className="relative mt-6">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#bfbfbf]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索组件名称、描述或分类…"
          className="aui-docs-search"
        />
      </div>

      {total === 0 ? (
        <div className="mt-16 text-center text-sm text-[#8c8c8c]">
          没有找到匹配「{query}」的组件
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {filtered.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <div className="mb-4 flex items-center gap-2.5">
                <h2 className="text-[16px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
                  {section.title}
                </h2>
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#f5f5f5] px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-[#8c8c8c]">
                  {section.components.length}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {section.components.map((component) => (
                  <OverviewCard key={component.slug} component={component} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
