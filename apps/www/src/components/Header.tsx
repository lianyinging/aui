"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const MAIN_NAV = [
  {
    href: "/",
    label: "首页",
    match: (p: string) => p === "/",
  },
  {
    href: "/components",
    label: "组件",
    match: (p: string) => p.startsWith("/components"),
  },
  {
    href: "/about",
    label: "关于我",
    match: (p: string) => p === "/about" || p.startsWith("/about/"),
  },
] as const;

function isNavActive(pathname: string | null, item: (typeof MAIN_NAV)[number]) {
  if (!pathname) return false;
  return item.match(pathname);
}

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <>
    <header
      className={
        onHome
          ? "fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[rgba(5,7,11,0.35)] text-white [backdrop-filter:saturate(140%)_blur(10px)] [-webkit-backdrop-filter:saturate(140%)_blur(10px)]"
          : "fixed inset-x-0 top-0 z-50 border-b border-[#f0f0f0] bg-white"
      }
    >
      <div
        className={
          onHome
            ? "relative mx-auto flex h-[72px] max-w-[1280px] items-center gap-7 px-6"
            : "relative mx-auto flex h-[72px] max-w-[1280px] items-center gap-4 px-4 sm:px-6"
        }
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5"
          aria-label="AUI 首页"
        >
          <Logo
            size={34}
            className={onHome ? "text-white [&_span]:text-white" : undefined}
          />
          <span
            className={
              onHome
                ? "rounded-md bg-emerald-500/25 px-2 py-0.5 text-[12px] font-semibold tracking-wide text-emerald-300"
                : "rounded-md bg-[#e6f4ff] px-2 py-0.5 text-[12px] font-semibold tracking-wide text-[#1677ff]"
            }
          >
            AI
          </span>
        </Link>

        {onHome ? (
          <>
            <nav
              className="hidden min-w-0 items-center gap-7 text-[16px] font-medium tracking-[-0.01em] sm:flex"
              aria-label="主导航"
            >
              {MAIN_NAV.map((item) => {
                const active = isNavActive(pathname, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap ${
                      active
                        ? "text-white"
                        : "text-white/60 transition-colors hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <span className="hidden rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/55 sm:inline">
                0.1.0
              </span>
              <GitHubLink dark />
            </div>
          </>
        ) : (
          <>
            <div className="ml-2 hidden min-w-0 flex-1 items-center sm:flex">
              <nav
                className="inline-flex max-w-full items-center gap-7 overflow-x-auto text-[16px] font-medium"
                aria-label="主导航"
              >
                {MAIN_NAV.map((item) => {
                  const active = isNavActive(pathname, item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`whitespace-nowrap transition-colors ${
                        active
                          ? "text-[#1677ff]"
                          : "text-[#595959] hover:text-[#1677ff]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden rounded-full border border-[#e6e8ec] bg-white px-3 py-1.5 text-[12px] text-[#8c8c8c] sm:inline">
                0.1.0
              </span>
              <GitHubLink />
            </div>
          </>
        )}
      </div>
    </header>
    {/* fixed 顶栏占位，避免 sticky 在滚动时重算导致抖动 */}
    {!onHome ? <div className="h-[72px] shrink-0" aria-hidden /> : null}
    </>
  );
}

function GitHubLink({ dark }: { dark?: boolean }) {
  return (
    <a
      href="https://github.com/lianyinging/aui"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub"
      className={
        dark
          ? "inline-flex size-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          : "inline-flex size-10 items-center justify-center rounded-full text-[#595959] transition-colors hover:bg-black/[0.04] hover:text-[#1677ff]"
      }
    >
      <svg viewBox="0 0 24 24" className="size-[20px]" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.73.5.5 5.78.5 12.1c0 5.13 3.29 9.47 7.86 11.01.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.56-3.88-1.56-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.22 1.79 1.22 1.04 1.8 2.73 1.28 3.4.98.1-.76.41-1.28.74-1.57-2.55-.29-5.23-1.3-5.23-5.78 0-1.28.45-2.32 1.2-3.14-.12-.3-.52-1.5.11-3.12 0 0 .98-.32 3.2 1.2a10.9 10.9 0 0 1 5.82 0c2.22-1.52 3.2-1.2 3.2-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.86 1.2 3.14 0 4.49-2.69 5.48-5.25 5.77.42.37.79 1.1.79 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.8.56A11.6 11.6 0 0 0 23.5 12.1C23.5 5.78 18.27.5 12 .5Z" />
      </svg>
    </a>
  );
}
