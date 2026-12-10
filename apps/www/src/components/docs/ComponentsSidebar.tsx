"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATALOG, getComponentNavLabel } from "@/data/components";
import "./docs.css";

const INTRO_LINKS = [
  { href: "/components", label: "总览", match: (p: string) => p === "/components" },
  {
    href: "/components/getting-started",
    label: "快速开始",
    match: (p: string) => p === "/components/getting-started",
  },
  {
    href: "/components/installation",
    label: "安装",
    match: (p: string) => p === "/components/installation",
  },
];

export function ComponentsSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* 占位：fixed 侧栏脱离文档流后保持内容区宽度 */}
      <div className="aui-docs-sidebar-spacer hidden shrink-0 lg:block" aria-hidden />
      <aside className="aui-docs-sidebar w-full lg:w-[248px]">
        <div className="aui-docs-sidebar-scroll">
          <nav aria-label="组件导航">
            <div className="aui-docs-sidebar-group">
              <div className="aui-docs-sidebar-group__title">介绍</div>
              <ul className="aui-docs-sidebar-list">
                {INTRO_LINKS.map((item) => {
                  const active = item.match(pathname);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`aui-docs-sidebar-link ${active ? "is-active" : ""}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {CATALOG.map((section) => (
              <div key={section.id} className="aui-docs-sidebar-group">
                <div className="aui-docs-sidebar-group__title">{section.title}</div>
                <ul className="aui-docs-sidebar-list">
                  {section.components.map((component) => {
                    const href = `/components/${component.slug}`;
                    const active = pathname === href;
                    return (
                      <li key={component.slug}>
                        <Link
                          href={href}
                          className={`aui-docs-sidebar-link ${active ? "is-active" : ""}`}
                          title={getComponentNavLabel(component)}
                        >
                          <span className="aui-docs-sidebar-link__en">{component.enName}</span>
                          <span className="aui-docs-sidebar-link__zh">{component.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
