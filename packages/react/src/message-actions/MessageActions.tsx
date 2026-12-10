"use client";

import type { ReactNode } from "react";
import "../styles/tokens.css";
import "./message-actions.css";

export type MessageAction = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export type MessageActionsMetaItem = {
  key?: string;
  label: ReactNode;
  href?: string;
  onClick?: () => void;
};

export type MessageActionsProps = {
  className?: string;
  /** pill = 胶囊文字；footnote = 图标脚注（默认） */
  variant?: "pill" | "footnote";
  actions?: MessageAction[];
  /** 右侧脚注元信息（仅 footnote） */
  meta?: MessageActionsMetaItem[] | ReactNode;
  onAction?: (id: string) => void;
};

const FOOTNOTE_ACTIONS: MessageAction[] = [
  { id: "copy", label: "复制" },
  { id: "up", label: "赞" },
  { id: "down", label: "踩" },
];

const PILL_ACTIONS: MessageAction[] = [
  { id: "copy", label: "复制" },
  { id: "retry", label: "重试" },
  { id: "share", label: "分享" },
  { id: "up", label: "赞" },
  { id: "down", label: "踩" },
];

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function ThumbsUpIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 11v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h2l4.2-7.2A2 2 0 0 1 12 3h.5a2 2 0 0 1 1.9 2.5L13.5 10H19a2 2 0 0 1 2 2.3l-1 6A2 2 0 0 1 18 20h-7" />
    </svg>
  );
}

function ThumbsDownIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17 13V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2l-4.2 7.2A2 2 0 0 1 10 21h-.5a2 2 0 0 1-1.9-2.5L8.5 14H5a2 2 0 0 1-2-2.3l1-6A2 2 0 0 1 6 4h7" />
    </svg>
  );
}

function RetryIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

const BUILTIN_ICONS: Record<string, ReactNode> = {
  copy: <CopyIcon />,
  up: <ThumbsUpIcon />,
  like: <ThumbsUpIcon />,
  down: <ThumbsDownIcon />,
  dislike: <ThumbsDownIcon />,
  retry: <RetryIcon />,
  share: <ShareIcon />,
  edit: <EditIcon />,
};

function resolveIcon(action: MessageAction): ReactNode | null {
  if (action.icon !== undefined) return action.icon;
  return BUILTIN_ICONS[action.id] ?? null;
}

function isMetaList(meta: MessageActionsMetaItem[] | ReactNode): meta is MessageActionsMetaItem[] {
  return Array.isArray(meta);
}

export function MessageActions({
  className = "",
  variant = "footnote",
  actions,
  meta,
  onAction,
}: MessageActionsProps) {
  const resolvedActions = actions ?? (variant === "pill" ? PILL_ACTIONS : FOOTNOTE_ACTIONS);
  const rootClass = [
    "aui-message-actions",
    `aui-message-actions--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass} role="toolbar">
      <div className="aui-message-actions__group">
        {resolvedActions.map((a) => {
          const icon = variant === "footnote" ? resolveIcon(a) : null;
          return (
            <button
              key={a.id}
              type="button"
              className="aui-message-actions__btn"
              aria-label={a.label}
              title={a.label}
              onClick={() => onAction?.(a.id)}
            >
              {icon ?? a.label}
            </button>
          );
        })}
      </div>

      {variant === "footnote" && meta ? (
        <div className="aui-message-actions__meta">
          {isMetaList(meta)
            ? meta.map((item, index) => {
                const key = item.key ?? String(index);
                const classNameMeta = "aui-message-actions__meta-item";
                if (item.href) {
                  return (
                    <a
                      key={key}
                      className={`${classNameMeta} aui-message-actions__meta-link`}
                      href={item.href}
                      onClick={item.onClick}
                    >
                      {item.label}
                    </a>
                  );
                }
                if (item.onClick) {
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`${classNameMeta} aui-message-actions__meta-link`}
                      onClick={item.onClick}
                    >
                      {item.label}
                    </button>
                  );
                }
                return (
                  <span key={key} className={classNameMeta}>
                    {item.label}
                  </span>
                );
              })
            : meta}
        </div>
      ) : null}
    </div>
  );
}
