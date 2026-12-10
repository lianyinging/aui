"use client";

import Link from "next/link";
import { useMemo, useState, type ComponentType, type ReactNode } from "react";
import { CATALOG, getComponentNavLabel, type CatalogComponent } from "@/data/components";
import { getGuidePage, type GuideDemoMeta } from "@/data/guide-pages";
import { COMPONENT_GUIDE_DEMOS } from "@/components/docs/guide-demos/ComponentGuideDemos";
import "./docs.css";

type Props = {
  component: CatalogComponent;
};

type Neighbor = { href: string; title: string };

function getNeighbors(slug: string): { prev?: Neighbor; next?: Neighbor } {
  const flat: Neighbor[] = [
    { href: "/components", title: "总览" },
    { href: "/components/getting-started", title: "快速开始" },
    { href: "/components/installation", title: "安装" },
    ...CATALOG.flatMap((section) =>
      section.components.map((c) => ({
        href: `/components/${c.slug}`,
        title: getComponentNavLabel(c),
      })),
    ),
  ];
  const index = flat.findIndex((item) => item.href === `/components/${slug}`);
  if (index < 0) return {};
  return {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index < flat.length - 1 ? flat[index + 1] : undefined,
  };
}

function DemoBlock({
  demo,
  preview,
}: {
  demo: GuideDemoMeta;
  preview: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(demo.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id={demo.id} className="scroll-mt-24">
      <div className="mb-3">
        <h3 className="text-[16px] font-semibold text-[#1a1a1a]">{demo.title}</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-[#8c8c8c]">
          {demo.description}
        </p>
      </div>
      <div className="aui-docs-demo">
        <div className="aui-docs-demo__stage md:min-h-[240px] md:p-12">{preview}</div>
        <div className="aui-docs-demo__toolbar">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="text-[13px] font-medium text-[#1677ff] transition-colors hover:text-[#4096ff]"
          >
            {open ? "隐藏源代码" : "显示源代码"}
          </button>
          <button
            type="button"
            onClick={() => void copy()}
            className="text-[12px] text-[#8c8c8c] transition-colors hover:text-[#1677ff]"
          >
            {copied ? "已复制" : "复制代码"}
          </button>
        </div>
        {open ? (
          <pre className="aui-docs-demo__code">
            <code>{demo.code}</code>
          </pre>
        ) : null}
      </div>
    </section>
  );
}

function AiPromptBlock({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="ai-prompt" className="mt-12 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
            AI 生成提示词
          </h2>
          <p className="mt-2 max-w-[560px] text-[13px] leading-relaxed text-[#8c8c8c]">
            不想接入组件库时，可复制下面提示词，用 Cursor / ChatGPT 等工具自行生成同类组件。
          </p>
        </div>
        <button
          type="button"
          onClick={() => void copy()}
          className="inline-flex shrink-0 items-center rounded-full border border-[#e6e8ec] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1677ff] transition-colors hover:border-[#91caff] hover:bg-[#e6f4ff]"
        >
          {copied ? "已复制" : "复制提示词"}
        </button>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-[#f0f0f0] bg-[#fafafa] px-4 py-4 text-[12.5px] leading-relaxed whitespace-pre-wrap text-[#595959]">
        <code>{prompt}</code>
      </pre>
    </section>
  );
}

function ApiTable({
  title,
  rows,
}: {
  title: string;
  rows: { name: string; description: string; type: string; defaultValue?: string }[];
}) {
  return (
    <section
      id={`api-${title.replace(/[^a-zA-Z0-9\u4e00-\u9fa5.-]/g, "-")}`}
      className="scroll-mt-24"
    >
      <h3 className="text-[16px] font-semibold text-[#1a1a1a]">{title}</h3>
      <div className="aui-docs-api mt-3">
        <table>
          <thead>
            <tr>
              <th>属性</th>
              <th>说明</th>
              <th>类型</th>
              <th>默认值</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td className="font-mono text-[12px] text-[#1a1a1a]">{row.name}</td>
                <td className="text-[#595959]">{row.description}</td>
                <td className="type">{row.type}</td>
                <td className="font-mono text-[12px] text-[#8c8c8c]">
                  {row.defaultValue ?? "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function GuideDetail({ component }: Props) {
  const guide = useMemo(() => getGuidePage(component.slug), [component.slug]);
  const neighbors = useMemo(() => getNeighbors(component.slug), [component.slug]);
  if (!guide) return null;

  const demos: Record<string, ComponentType> =
    COMPONENT_GUIDE_DEMOS[component.slug] ?? {};

  return (
    <div className="flex min-w-0 flex-1 gap-10 pb-20">
      <article className="min-w-0 flex-1">
        <nav className="mb-3.5 flex items-center gap-2 text-[13px] text-[#8c8c8c]">
          <Link href="/components" className="aui-docs-link">
            组件
          </Link>
          <span>/</span>
          <span>{component.category}</span>
        </nav>

        <h1 className="text-[34px] font-semibold tracking-[-0.02em] text-[#1a1a1a]">
          {guide.title}
        </h1>
        <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-[#595959]">
          {guide.subtitle}
        </p>

        <div className="mt-5 rounded-lg border border-[#f0f0f0] bg-[#fafafa] px-4 py-3 text-[13px] text-[#595959]">
          <code className="text-[#c41d7f]">
            {`import { ${guide.importName} } from "@aui/react"`}
          </code>
        </div>

        <section id="when-to-use" className="mt-12 scroll-mt-24">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
            何时使用
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-[#595959]">
            {guide.whenToUse.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <AiPromptBlock prompt={guide.aiPrompt} />

        <section id="demos" className="mt-14 scroll-mt-24">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
            代码演示
          </h2>
          <div className="mt-8 space-y-12">
            {guide.demos.map((demo) => {
              const Demo = demos[demo.id];
              return (
                <DemoBlock
                  key={demo.id}
                  demo={demo}
                  preview={
                    Demo ? <Demo /> : <span className="text-sm text-[#8c8c8c]">预览</span>
                  }
                />
              );
            })}
          </div>
        </section>

        <section id="api" className="mt-16 scroll-mt-24">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
            API
          </h2>
          <div className="mt-8 space-y-10">
            {guide.api.map((table) => (
              <ApiTable key={table.title} title={table.title} rows={table.rows} />
            ))}
          </div>
        </section>

        <nav className="aui-docs-pager" aria-label="上下篇">
          {neighbors.prev ? (
            <Link href={neighbors.prev.href}>
              <span className="label">上一篇</span>
              <span className="title">{neighbors.prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {neighbors.next ? (
            <Link href={neighbors.next.href} className="is-next">
              <span className="label">下一篇</span>
              <span className="title">{neighbors.next.title}</span>
            </Link>
          ) : null}
        </nav>
      </article>

      <aside className="hidden h-fit w-[168px] shrink-0 self-start xl:sticky xl:top-[88px] xl:block">
        <div className="mb-2 text-[12px] font-medium tracking-[0.04em] text-[#8c8c8c]">
          本页目录
        </div>
        <ul className="aui-docs-toc space-y-0.5 border-l border-[#f0f0f0]">
          <li>
            <a href="#when-to-use">何时使用</a>
          </li>
          <li>
            <a href="#ai-prompt">AI 生成提示词</a>
          </li>
          <li>
            <a href="#demos">代码演示</a>
          </li>
          {guide.demos.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`} className="!pl-6 !text-[12px]">
                {d.title}
              </a>
            </li>
          ))}
          <li>
            <a href="#api">API</a>
          </li>
          {guide.api.map((table) => (
            <li key={table.title}>
              <a
                href={`#api-${table.title.replace(/[^a-zA-Z0-9\u4e00-\u9fa5.-]/g, "-")}`}
                className="!pl-6 !text-[12px]"
              >
                {table.title}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
