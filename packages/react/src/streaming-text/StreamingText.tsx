import type { ReactNode } from "react";
import "../styles/tokens.css";
import "./streaming-text.css";

export type StreamingTextProps = {
  className?: string;
  children?: ReactNode;
  showCursor?: boolean;
};

export function StreamingText({
  className = "",
  children = "正在随 token 到达流式输出回答",
  showCursor = true,
}: StreamingTextProps) {
  return (
    <p className={["aui-streaming-text", className].filter(Boolean).join(" ")}>
      {children}
      {showCursor && <span className="aui-streaming-text__cursor" aria-hidden />}
    </p>
  );
}
