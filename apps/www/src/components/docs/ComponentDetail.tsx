"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/base-path";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import type { CatalogComponent } from "@/data/components";
import {
  getComponentPageMeta,
  type PageVariant,
} from "@/data/component-pages";
import { SLUG_IMPORT_NAME } from "@/data/docs";
import { LibraryDemo } from "@/components/docs/LibraryDemo";

type Props = {
  component: CatalogComponent;
};

const INSTALL_BY_FRAMEWORK = {
  react: [
    { id: "npm", label: "npm", command: "npm i @aui/react" },
    { id: "pnpm", label: "pnpm", command: "pnpm add @aui/react" },
    { id: "yarn", label: "yarn", command: "yarn add @aui/react" },
  ],
  vue: [
    { id: "npm", label: "npm", command: "npm i @aui/vue" },
    { id: "pnpm", label: "pnpm", command: "pnpm add @aui/vue" },
    { id: "yarn", label: "yarn", command: "yarn add @aui/vue" },
  ],
} as const;

const FRAMEWORK_TABS = [
  { id: "react", label: "React" },
  { id: "vue", label: "Vue" },
] as const;

export function ComponentDetail({ component }: Props) {
  const meta = useMemo(
    () =>
      getComponentPageMeta(
        component.slug,
        component.variants,
        component.description,
      ),
    [component],
  );

  const [variantId, setVariantId] = useState(meta.variants[0]?.id ?? "default");
  const [previewTheme, setPreviewTheme] = useState<"light" | "dark">("light");
  const [installTab, setInstallTab] = useState<"npm" | "pnpm" | "yarn">("npm");
  const [framework, setFramework] = useState<(typeof FRAMEWORK_TABS)[number]["id"]>("react");
  const [fileIndex, setFileIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeVariant =
    meta.variants.find((v) => v.id === variantId) ?? meta.variants[0]!;
  const installTabs =
    framework === "vue" ? INSTALL_BY_FRAMEWORK.vue : INSTALL_BY_FRAMEWORK.react;
  const install = installTabs.find((t) => t.id === installTab) ?? installTabs[0];
  const activeFile = meta.files[fileIndex] ?? meta.files[0]!;
  const importName = SLUG_IMPORT_NAME[component.slug] ?? component.name;

  const vueCode = `<script setup lang="ts">
import { ${importName} } from "@aui/vue";
import "@aui/vue/styles.css";
</script>

<template>
  <${importName} />
</template>
`;

  const copyText = async (text: string, kind: "install" | "code") => {
    try {
      await navigator.clipboard.writeText(text);
      if (kind === "install") {
        setCopiedInstall(true);
        window.setTimeout(() => setCopiedInstall(false), 1200);
      } else {
        setCopiedCode(true);
        window.setTimeout(() => setCopiedCode(false), 1200);
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <article className="min-w-0 flex-1 pb-20">
      {/* Breadcrumb */}
      <nav className="mb-3.5 flex items-center gap-2 text-[13px] text-ab-subtle">
        <Link href="/components" className="transition-colors hover:text-ab-text">
          组件
        </Link>
        <span>/</span>
        <span>{component.category}</span>
      </nav>

      {/* Title + description */}
      <h1 className="flex items-center gap-3 text-[34px] font-semibold tracking-[-0.02em] text-ab-text">
        {component.enName} {component.name}
      </h1>
      <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-ab-subtle">
        {meta.longDescription}
      </p>

      {/* Author */}
      <div className="mt-[18px] flex items-center gap-2 text-[13px]">
        <span className="text-ab-subtle">组件作者</span>
        <AuthorChip />
      </div>

      {/* Variants */}
      <section className="mt-10">
        <h2 className="text-[15px] font-semibold text-ab-text">变体</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {meta.variants.map((v) => (
            <VariantChip
              key={v.id}
              variant={v}
              active={v.id === activeVariant.id}
              onClick={() => setVariantId(v.id)}
            />
          ))}
        </div>
      </section>

      {/* Preview */}
      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-ab-text">预览</h2>
          <Segmented
            value={previewTheme}
            onChange={setPreviewTheme}
            options={[
              { id: "light", label: "浅色" },
              { id: "dark", label: "深色" },
            ]}
          />
        </div>

        <div
          className={`relative overflow-hidden rounded-2xl border border-ab-border shadow-ab-card ${
            previewTheme === "dark" ? "bg-[#121417] text-white" : "bg-ab-surface"
          }`}
        >
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <IconButton
              label="重播预览"
              onClick={() => setReplayKey((k) => k + 1)}
            >
              <RefreshIcon />
            </IconButton>
            <IconButton
              label="全屏预览"
              onClick={() => {
                const el = document.getElementById(`preview-${component.slug}`);
                void el?.requestFullscreen?.();
              }}
            >
              <ExpandIcon />
            </IconButton>
          </div>

          <div
            id={`preview-${component.slug}`}
            key={replayKey}
            className={`flex min-h-[560px] items-center justify-center p-14 md:min-h-[640px] md:p-20 ${
              previewTheme === "dark" ? "bg-[#121417]" : "bg-[#FBFBFB]"
            }`}
          >
            <div
              data-theme={previewTheme}
              className={
                previewTheme === "dark"
                  ? "[color-scheme:dark] [&_.aui-thinking]:opacity-90"
                  : ""
              }
            >
              <LibraryDemo slug={component.slug} variantId={activeVariant.id} />
            </div>
          </div>
        </div>
      </section>

      {/* Install */}
      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-ab-text">安装</h2>
          <InvertedSegmented
            value={installTab}
            onChange={setInstallTab}
            options={installTabs.map((t) => ({ id: t.id, label: t.label }))}
          />
        </div>
        <div className="overflow-hidden rounded-2xl border border-ab-border bg-ab-surface shadow-ab-card">
          <div className="flex items-center justify-between border-b border-ab-border px-4 py-2.5">
            <span className="text-[12px] text-ab-subtle">{install.label}</span>
            <button
              type="button"
              className="text-[12px] text-ab-subtle transition-colors hover:text-ab-text"
              onClick={() => copyText(install.command, "install")}
            >
              {copiedInstall ? "已复制" : "复制"}
            </button>
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed text-ab-text">
            <code>{install.command}</code>
          </pre>
        </div>
      </section>

      {/* Code */}
      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-ab-text">代码</h2>
          <Segmented
            value={framework}
            onChange={setFramework}
            options={FRAMEWORK_TABS.map((t) => ({ id: t.id, label: t.label }))}
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-ab-border bg-ab-surface shadow-ab-card">
          {framework === "vue" ? (
            <>
              <div className="flex items-center justify-between gap-3 border-b border-ab-border px-2">
                <div className="flex min-w-0 items-center gap-0 overflow-x-auto">
                  <button
                    type="button"
                    className="relative shrink-0 px-3 py-2.5 text-[12.5px] font-medium text-ab-text"
                  >
                    {importName}.vue
                    <span className="absolute right-3 bottom-0 left-3 h-[2px] rounded-full bg-ab-text" />
                  </button>
                </div>
                <button
                  type="button"
                  className="mr-2 shrink-0 text-[12px] text-ab-subtle transition-colors hover:text-ab-text"
                  onClick={() => copyText(vueCode, "code")}
                >
                  {copiedCode ? "已复制" : "复制"}
                </button>
              </div>
              <CodeBlock code={vueCode} />
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3 border-b border-ab-border px-2">
                <div className="flex min-w-0 items-center gap-0 overflow-x-auto">
                  {meta.files.map((file, i) => (
                    <button
                      key={file.name}
                      type="button"
                      onClick={() => setFileIndex(i)}
                      className={`relative shrink-0 px-3 py-2.5 text-[12.5px] transition-colors ${
                        i === fileIndex
                          ? "font-medium text-ab-text"
                          : "text-ab-subtle hover:text-ab-text"
                      }`}
                    >
                      {file.name}
                      {i === fileIndex && (
                        <span className="absolute right-3 bottom-0 left-3 h-[2px] rounded-full bg-ab-text" />
                      )}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="mr-2 shrink-0 text-[12px] text-ab-subtle transition-colors hover:text-ab-text"
                  onClick={() => copyText(activeFile.code, "code")}
                >
                  {copiedCode ? "已复制" : "复制"}
                </button>
              </div>
              <CodeBlock code={activeFile.code} />
            </>
          )}
        </div>
      </section>
    </article>
  );
}

function AuthorChip() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ab-border bg-ab-surface py-1 pr-3 pl-1 shadow-ab-sm">
      <Image
        src={withBasePath("/brand/logo.png")}
        alt=""
        width={24}
        height={24}
        className="size-6 rounded-full object-cover"
      />
      <span className="font-medium text-ab-text">AUI</span>
    </span>
  );
}

function VariantChip({
  variant,
  active,
  onClick,
}: {
  variant: PageVariant;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
        active
          ? "border-ab-border bg-ab-surface text-ab-text shadow-ab-sm"
          : "border-transparent bg-ab-accent-soft text-ab-subtle hover:text-ab-text"
      }`}
    >
      {variant.name}
    </button>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-full bg-ab-accent-soft p-1">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
            value === opt.id
              ? "bg-ab-surface text-ab-text shadow-ab-sm"
              : "text-ab-subtle hover:text-ab-text"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function InvertedSegmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-full bg-ab-accent-soft p-1">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
            value === opt.id
              ? "bg-ab-accent text-ab-on-accent"
              : "text-ab-subtle hover:text-ab-text"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-8 items-center justify-center rounded-lg border border-ab-border bg-ab-surface/90 text-ab-subtle shadow-ab-sm backdrop-blur transition-colors hover:text-ab-text"
    >
      {children}
    </button>
  );
}

function CodeBlock({ code }: { code: string }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className="overflow-x-auto">
      <pre className="min-w-full p-4 font-mono text-[12.5px] leading-[1.7] text-ab-text">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="flex">
              <span className="w-8 shrink-0 select-none pr-4 text-right text-ab-subtle/70">
                {i + 1}
              </span>
              <span className="whitespace-pre">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 12a8 8 0 0 1 14.2-5.1M20 12a8 8 0 0 1-14.2 5.1" strokeLinecap="round" />
      <path d="M18 4v4h-4M6 20v-4h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 3H3v6M15 3h6v6M9 21H3v-6M21 15v6h-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
