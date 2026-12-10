import type { HTMLAttributes } from "react";
import "../styles/tokens.css";
import "./thinking-state.css";

export type ThinkingStateProps = HTMLAttributes<HTMLSpanElement> & {
  /** Label text shown while the agent is thinking */
  label?: string;
};

export function ThinkingState({
  label = "思考中",
  className = "",
  ...props
}: ThinkingStateProps) {
  return (
    <span className={["aui-thinking", className].filter(Boolean).join(" ")} {...props}>
      {label}
    </span>
  );
}
