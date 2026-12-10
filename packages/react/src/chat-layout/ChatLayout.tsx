import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "../styles/tokens.css";
import "./chat-layout.css";

export type ChatLayoutProps = HTMLAttributes<HTMLDivElement> & {
  /** Left or right session rail */
  sidebar?: ReactNode;
  /** Main chat column */
  children?: ReactNode;
  /** Sidebar edge */
  sidebarPlacement?: "start" | "end";
  /** Sidebar width — number becomes px */
  sidebarWidth?: number | string;
  /** Fill parent height (default true) */
  fill?: boolean;
  /** Show divider between sidebar and main */
  bordered?: boolean;
};

export function ChatLayout({
  sidebar,
  children,
  sidebarPlacement = "start",
  sidebarWidth,
  fill = true,
  bordered = true,
  className = "",
  style,
  ...props
}: ChatLayoutProps) {
  const widthStyle: CSSProperties | undefined = sidebarWidth
    ? {
        ["--aui-sidebar-width" as string]:
          typeof sidebarWidth === "number" ? `${sidebarWidth}px` : sidebarWidth,
      }
    : undefined;

  return (
    <div
      className={[
        "aui-chat-layout",
        fill ? "aui-chat-layout--fill" : "",
        bordered ? "aui-chat-layout--bordered" : "",
        sidebarPlacement === "end" ? "aui-chat-layout--sidebar-end" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...widthStyle, ...style }}
      {...props}
    >
      {sidebar ? (
        <aside className="aui-chat-layout__sidebar">{sidebar}</aside>
      ) : null}
      <div className="aui-chat-layout__main">{children}</div>
    </div>
  );
}
