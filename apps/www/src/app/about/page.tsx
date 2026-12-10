import type { Metadata } from "next";
import Link from "next/link";
import "@/components/docs/docs.css";

export const metadata: Metadata = {
  title: "关于我 · AUI",
  description: "AUI 开源维护者与项目说明。",
};

export default function AboutPage() {
  return (
    <div className="aui-docs-shell min-h-[70vh]">
      <article className="mx-auto max-w-[720px] px-6 pt-16 pb-28">
        <h1 className="text-[clamp(28px,4vw,40px)] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
          关于我
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#595959]">
          我在做面向 AI 智能体产品的开源 UI 组件库 AUI，希望把 RICH
          设计范式落到可直接安装使用的 React / Vue 组件上。
        </p>

        <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-[#595959]">
          <p>
            AUI 关注唤醒、表达、确认与反馈全链路：从欢迎态、输入仓、思考过程，到气泡列表与审批卡片，帮助你更快搭出可信的人机协作界面。
          </p>
          <p>
            项目持续开源更新。欢迎通过 GitHub 提 Issue / PR，或先从组件文档开始试用。
          </p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/components"
            className="inline-flex rounded-full bg-[#1677ff] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4096ff]"
          >
            浏览组件
          </Link>
          <a
            href="https://github.com/lianyinging/aui"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full border border-[#d9d9d9] bg-white px-5 py-2.5 text-sm font-medium text-[#1a1a1a] transition-colors hover:border-[#91caff] hover:text-[#1677ff]"
          >
            GitHub
          </a>
        </div>
      </article>
    </div>
  );
}
