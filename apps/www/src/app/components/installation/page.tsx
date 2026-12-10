import type { Metadata } from "next";
import Link from "next/link";
import "@/components/docs/docs.css";

export const metadata: Metadata = {
  title: "安装 · AUI",
  description: "安装 @aui/react，并配置样式与 peer 依赖。",
};

export default function InstallationPage() {
  return (
    <article className="min-w-0 flex-1 pb-16">
      <h1 className="text-[clamp(28px,4vw,36px)] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
        安装
      </h1>
      <p className="mt-3 max-w-[720px] text-[15px] leading-relaxed text-[#595959]">
        使用包管理器安装组件库。Peer 依赖为{" "}
        <code className="aui-docs-code-inline">react</code> /{" "}
        <code className="aui-docs-code-inline">react-dom</code> ≥ 18。
      </p>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          包管理器
        </h2>
        <div className="mt-4 space-y-3">
          {[
            { label: "npm · React", cmd: "npm i @aui/react" },
            { label: "npm · Vue", cmd: "npm i @aui/vue" },
            { label: "pnpm · React", cmd: "pnpm add @aui/react" },
            { label: "pnpm · Vue", cmd: "pnpm add @aui/vue" },
          ].map((item) => (
            <div key={item.label}>
              <div className="mb-1.5 text-[12px] font-medium text-[#8c8c8c]">
                {item.label}
              </div>
              <pre className="aui-docs-demo__code rounded-xl border border-[#f0f0f0]">
                <code>{item.cmd}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          样式
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#595959]">
          在应用根入口（例如 Next.js 的{" "}
          <code className="aui-docs-code-inline">layout.tsx</code>
          ）引入：
        </p>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`import "@aui/react/styles.css";`}</code>
        </pre>
        <p className="mt-3 text-[14px] leading-relaxed text-[#595959]">
          可通过 CSS 变量覆盖主题色，例如{" "}
          <code className="aui-docs-code-inline">--aui-accent</code>、
          <code className="aui-docs-code-inline">--aui-border</code>。
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          Next.js
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#595959]">
          App Router 下建议在{" "}
          <code className="aui-docs-code-inline">next.config</code> 中加入：
        </p>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`const nextConfig = {
  transpilePackages: ["@aui/react"],
};`}</code>
        </pre>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          本地 monorepo
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#595959]">
          本仓库开发时使用 workspace 协议：
        </p>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`"@aui/react": "workspace:*"`}</code>
        </pre>
        <p className="mt-3 text-[14px] text-[#595959]">
          然后执行 <code className="aui-docs-code-inline">pnpm build:react</code>{" "}
          与 <code className="aui-docs-code-inline">pnpm dev</code>。也可先看{" "}
          <Link href="/components/getting-started" className="aui-docs-link">
            快速开始
          </Link>
          。
        </p>
      </section>

      <nav className="aui-docs-pager" aria-label="上下篇">
        <Link href="/components/getting-started">
          <span className="label">上一篇</span>
          <span className="title">快速开始</span>
        </Link>
        <Link href="/components/thinking-state" className="is-next">
          <span className="label">下一篇</span>
          <span className="title">思考状态</span>
        </Link>
      </nav>
    </article>
  );
}
