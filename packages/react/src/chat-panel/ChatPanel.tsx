import type { HTMLAttributes, ReactNode } from "react";
import "../styles/tokens.css";
import "./chat-panel.css";

export type ChatPanelProps = HTMLAttributes<HTMLDivElement> & {
  /** Top bar: title, status, actions */
  header?: ReactNode;
  /** Sticky bottom: input cabin / sender */
  footer?: ReactNode;
  /** Shown instead of children when empty is provided and `isEmpty` is true */
  empty?: ReactNode;
  /** Force empty state; if omitted, empty shows when children are null/undefined */
  isEmpty?: boolean;
  children?: ReactNode;
};

export function ChatPanel({
  header,
  footer,
  empty,
  isEmpty,
  children,
  className = "",
  ...props
}: ChatPanelProps) {
  const showEmpty =
    empty != null && (isEmpty === true || (isEmpty === undefined && children == null));

  return (
    <div
      className={["aui-chat-panel", className].filter(Boolean).join(" ")}
      {...props}
    >
      {header ? <div className="aui-chat-panel__header">{header}</div> : null}
      <div className="aui-chat-panel__body">
        {showEmpty ? (
          <div className="aui-chat-panel__empty">{empty}</div>
        ) : (
          <div className="aui-chat-panel__content">{children}</div>
        )}
      </div>
      {footer ? <div className="aui-chat-panel__footer">{footer}</div> : null}
    </div>
  );
}
