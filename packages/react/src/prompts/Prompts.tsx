"use client";

import type { HTMLAttributes, ReactNode } from "react";
import "../styles/tokens.css";
import "./prompts.css";

export type PromptItem = {
  key?: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
};

export type PromptsProps = Omit<HTMLAttributes<HTMLDivElement>, "onClick"> & {
  items?: PromptItem[];
  title?: ReactNode;
  /** Grid columns hint: auto wraps; `list` stacks vertically */
  layout?: "grid" | "list" | "wrap";
  onItemClick?: (item: PromptItem) => void;
};

const DEFAULT_ITEMS: PromptItem[] = [
  {
    key: "plan",
    label: "帮我拆解任务",
    description: "把目标拆成可执行步骤",
    icon: "✦",
  },
  {
    key: "review",
    label: "审查这段代码",
    description: "找风险与可改进点",
    icon: "◇",
  },
  {
    key: "write",
    label: "写一封邮件",
    description: "正式、简洁、可直接发送",
    icon: "✧",
  },
  {
    key: "explain",
    label: "用大白话解释",
    description: "把复杂概念讲清楚",
    icon: "○",
  },
];

export function Prompts({
  items = DEFAULT_ITEMS,
  title,
  layout = "grid",
  onItemClick,
  className = "",
  ...props
}: PromptsProps) {
  return (
    <div
      className={["aui-prompts", `aui-prompts--${layout}`, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {title ? <div className="aui-prompts__title">{title}</div> : null}
      <div className="aui-prompts__list" role="list">
        {items.map((item, index) => {
          const key = item.key ?? String(index);
          return (
            <button
              key={key}
              type="button"
              role="listitem"
              className={[
                "aui-prompts__item",
                item.disabled ? "aui-prompts__item--disabled" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={item.disabled}
              onClick={() => onItemClick?.(item)}
            >
              {item.icon ? (
                <span className="aui-prompts__icon" aria-hidden>
                  {item.icon}
                </span>
              ) : null}
              <span className="aui-prompts__body">
                <span className="aui-prompts__label">{item.label}</span>
                {item.description ? (
                  <span className="aui-prompts__desc">{item.description}</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
