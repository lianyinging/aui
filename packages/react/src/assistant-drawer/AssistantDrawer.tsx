"use client";

import { useEffect, useId, type HTMLAttributes, type ReactNode } from "react";
import "../styles/tokens.css";
import "./assistant-drawer.css";

export type AssistantDrawerProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  open?: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Drawer edge */
  placement?: "start" | "end";
  /** Width — number becomes px */
  width?: number | string;
  /** Sticky footer (usually input) */
  footer?: ReactNode;
  /** Extra header actions */
  extra?: ReactNode;
  /** Show dimmed backdrop */
  mask?: boolean;
  /** Close when clicking mask */
  maskClosable?: boolean;
  children?: ReactNode;
};

export function AssistantDrawer({
  open = false,
  onClose,
  title = "助手",
  description,
  placement = "end",
  width,
  footer,
  extra,
  mask = true,
  maskClosable = true,
  children,
  className = "",
  style,
  ...props
}: AssistantDrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const widthStyle =
    width != null
      ? {
          ["--aui-drawer-width" as string]:
            typeof width === "number" ? `${width}px` : width,
        }
      : undefined;

  return (
    <div
      className={[
        "aui-assistant-drawer",
        open ? "aui-assistant-drawer--open" : "",
        `aui-assistant-drawer--${placement}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...widthStyle, ...style }}
      {...props}
    >
      {mask ? (
        <button
          type="button"
          className="aui-assistant-drawer__mask"
          aria-label="关闭助手"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            if (maskClosable) onClose?.();
          }}
        />
      ) : null}
      <aside
        className="aui-assistant-drawer__panel"
        role="dialog"
        aria-modal={mask ? true : undefined}
        aria-labelledby={titleId}
        aria-hidden={!open}
      >
        <div className="aui-assistant-drawer__header">
          <div className="aui-assistant-drawer__heading">
            <div id={titleId} className="aui-assistant-drawer__title">
              {title}
            </div>
            {description ? (
              <div className="aui-assistant-drawer__desc">{description}</div>
            ) : null}
          </div>
          <div className="aui-assistant-drawer__header-actions">
            {extra}
            <button
              type="button"
              className="aui-assistant-drawer__close"
              aria-label="关闭"
              onClick={onClose}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="aui-assistant-drawer__body">{children}</div>
        {footer ? <div className="aui-assistant-drawer__footer">{footer}</div> : null}
      </aside>
    </div>
  );
}
