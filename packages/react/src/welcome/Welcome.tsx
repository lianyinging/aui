import type { HTMLAttributes, ReactNode } from "react";
import "../styles/tokens.css";
import "./welcome.css";

export type WelcomeProps = HTMLAttributes<HTMLDivElement> & {
  /** Icon / mark above the title */
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Extra actions under the description */
  extra?: ReactNode;
  /** Layout density */
  variant?: "default" | "compact";
};

export function Welcome({
  icon,
  title = "你好，我是 AUI 助手",
  description = "可以从下方提示开始，或直接输入你想做的事。",
  extra,
  variant = "default",
  className = "",
  ...props
}: WelcomeProps) {
  return (
    <div
      className={[
        "aui-welcome",
        variant === "compact" ? "aui-welcome--compact" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {icon ? <div className="aui-welcome__icon">{icon}</div> : null}
      {title ? <div className="aui-welcome__title">{title}</div> : null}
      {description ? <p className="aui-welcome__desc">{description}</p> : null}
      {extra ? <div className="aui-welcome__extra">{extra}</div> : null}
    </div>
  );
}
