import Link from "next/link";
import { Logo } from "./Logo";

type FooterProps = {
  /** Embed inside docs content column (no outer max-width / page padding). */
  embedded?: boolean;
};

export function Footer({ embedded = false }: FooterProps) {
  return (
    <footer
      className={
        embedded
          ? "mt-10 overflow-hidden rounded-2xl border border-white/8 bg-[#0b0d12] text-white"
          : "flex-none border-t border-white/8 bg-[#0b0d12] text-white"
      }
    >
      <div
        className={
          embedded
            ? "grid gap-10 px-6 py-10 md:grid-cols-[1.3fr_1fr_1fr] md:px-8 md:py-12"
            : "mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.3fr_1fr_1fr]"
        }
      >
        <div>
          <Logo size={28} className="text-white [&_span]:text-white" />
          <p className="mt-4 max-w-[360px] text-[13px] leading-relaxed text-white/55">
            沿着 RICH 设计范式，把角色、意图、会话与混合界面落成可安装组件。支持 React / Vue，免费使用。
          </p>
        </div>
        <div>
          <div className="text-[13px] font-semibold text-white/90">文档</div>
          <nav className="mt-3 flex flex-col gap-2 text-[13px] text-white/50">
            <Link href="/components" className="transition-colors hover:text-white">
              组件
            </Link>
            <Link
              href="/components/getting-started"
              className="transition-colors hover:text-white"
            >
              设计
            </Link>
            <Link
              href="/components/installation"
              className="transition-colors hover:text-white"
            >
              研发
            </Link>
            <Link
              href="/components/bubble"
              className="transition-colors hover:text-white"
            >
              Bubble
            </Link>
          </nav>
        </div>
        <div>
          <div className="text-[13px] font-semibold text-white/90">相关</div>
          <nav className="mt-3 flex flex-col gap-2 text-[13px] text-white/50">
            <a
              href="https://ant-design-x-vue.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              Ant Design X Vue
            </a>
            <Link href="/about" className="transition-colors hover:text-white">
              关于我
            </Link>
            <a
              href="https://github.com/lianyinging/aui"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
      <div className="border-t border-white/8">
        <div
          className={
            embedded
              ? "flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-[12px] text-white/40 md:px-8"
              : "mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-4 text-[12px] text-white/40"
          }
        >
          <span>AUI · 开源免费</span>
          <span>React + Vue</span>
        </div>
      </div>
    </footer>
  );
}
