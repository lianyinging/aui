import type { Metadata } from "next";
import Link from "next/link";
import "@/components/docs/docs.css";

export const metadata: Metadata = {
  title: "快速开始 · AUI",
  description: "五分钟接入 @aui/react，在项目中使用思考状态与智能体输入框。",
};

export default function GettingStartedPage() {
  return (
    <article className="min-w-0 flex-1 pb-16">
      <h1 className="text-[clamp(28px,4vw,36px)] font-semibold tracking-[-0.03em] text-[#1a1a1a]">
        快速开始
      </h1>
      <p className="mt-3 max-w-[720px] text-[15px] leading-relaxed text-[#595959]">
        AUI 提供面向 AI 智能体对话界面的组件，支持 React 与 Vue 3。官网用于浏览与演示，业务项目通过{" "}
        <code className="aui-docs-code-inline">@aui/react</code> 或{" "}
        <code className="aui-docs-code-inline">@aui/vue</code> 安装使用。
      </p>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          1. 安装
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#595959]">
          React 需要 18+，Vue 需要 3.4+。完整说明见{" "}
          <Link href="/components/installation" className="aui-docs-link">
            安装
          </Link>
          。
        </p>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`npm i @aui/react
# 或
npm i @aui/vue`}</code>
        </pre>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          2. 引入样式
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#595959]">
          组件自带样式，不依赖 Tailwind。在应用入口引入一次即可：
        </p>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`import "@aui/react/styles.css";
// 或
import "@aui/vue/styles.css";`}</code>
        </pre>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          3. 使用组件
        </h2>
        <pre className="aui-docs-demo__code mt-4 rounded-xl border border-[#f0f0f0]">
          <code>{`// React
import { ThinkingState, Sender } from "@aui/react";
import "@aui/react/styles.css";

// Vue
import { ThinkingState, Sender } from "@aui/vue";
import "@aui/vue/styles.css";`}</code>
        </pre>
      </section>

      <section className="mt-10">
        <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1a1a1a]">
          4. 下一步
        </h2>
        <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#595959]">
          <li>
            <Link href="/components/thinking-state" className="aui-docs-link">
              思考状态
            </Link>
            {" — "}最简组件，验证安装链路
          </li>
          <li>
            <Link href="/components/ai-agent-input" className="aui-docs-link">
              智能体输入框
            </Link>
            {" — "}技能标签、词槽、发送 / 停止
          </li>
          <li>
            <Link href="/components" className="aui-docs-link">
              组件总览
            </Link>
            {" — "}浏览全部演示与分类
          </li>
        </ul>
      </section>

      <nav className="aui-docs-pager" aria-label="上下篇">
        <Link href="/components">
          <span className="label">上一篇</span>
          <span className="title">总览</span>
        </Link>
        <Link href="/components/installation" className="is-next">
          <span className="label">下一篇</span>
          <span className="title">安装</span>
        </Link>
      </nav>
    </article>
  );
}
