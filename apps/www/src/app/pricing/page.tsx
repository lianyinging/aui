import type { Metadata } from "next";
import Link from "next/link";
import "@/components/docs/docs.css";

export const metadata: Metadata = {
  title: "许可与支持 · AUI",
  description: "AUI 开源免费，支持个人与商业项目使用。",
};

const points = [
  "开源免费，可直接 npm 安装使用",
  "支持 React 与 Vue 双端",
  "可用于个人与商业项目",
  "欢迎提交 Issue / PR 共建",
  "文档与演示持续更新",
];

export default function PricingPage() {
  return (
    <div className="aui-docs-shell min-h-[70vh]">
      <div className="mx-auto max-w-[920px] px-6 pt-16 pb-28">
        <div className="mx-auto max-w-[640px] text-center">
          <div className="inline-flex items-center rounded-full bg-[#e6f4ff] px-3 py-1 text-[12px] font-semibold tracking-wide text-[#1677ff]">
            OPEN SOURCE
          </div>
          <h1 className="mt-5 text-[clamp(32px,5vw,48px)] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1a1a1a]">
            开源免费，即装即用
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-[#595959]">
            AUI 面向智能体界面，基于 RICH 设计范式。全部组件开放源码，无订阅、无席位限制。
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-[560px] rounded-2xl border border-[#f0f0f0] bg-white p-8 shadow-[0_8px_24px_-16px_rgba(22,119,255,0.35)]">
          <div className="text-[15px] font-semibold text-[#1a1a1a]">社区版</div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-[-0.03em] text-[#1677ff]">
              ¥0
            </span>
            <span className="text-sm text-[#8c8c8c]">永久免费</span>
          </div>
          <ul className="mt-6 space-y-2.5">
            {points.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-[#1a1a1a]">
                <span className="mt-0.5 text-[#1677ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/components"
              className="inline-flex items-center justify-center rounded-full bg-[#1677ff] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4096ff]"
            >
              浏览组件
            </Link>
            <Link
              href="/components/getting-started"
              className="inline-flex items-center justify-center rounded-full border border-[#d9d9d9] bg-white px-5 py-2.5 text-sm font-medium text-[#1a1a1a] transition-colors hover:border-[#91caff] hover:text-[#1677ff]"
            >
              快速开始
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[640px] space-y-8">
          <h2 className="text-center text-lg font-semibold tracking-[-0.01em] text-[#1a1a1a]">
            常见问题
          </h2>
          <Faq
            q="支持哪些框架？"
            a="每个组件都提供可直接使用的 React 与 Vue 代码（@aui/react / @aui/vue）。组件包自带 CSS，项目里不必依赖 Tailwind。"
          />
          <Faq
            q="可以商用吗？"
            a="可以。开源许可允许个人与商业项目使用；具体以仓库 LICENSE 为准。"
          />
          <Faq
            q="如何获取更新？"
            a="通过 npm 升级包版本即可。文档站与演示会随组件同步更新。"
          />
        </div>
      </div>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="border-t border-[#f0f0f0] pt-6">
      <h3 className="text-[15px] font-medium text-[#1a1a1a]">{q}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#595959]">{a}</p>
    </div>
  );
}
