"use client";

import { useState, type HTMLAttributes, type ReactNode } from "react";
import "../styles/tokens.css";
import "./conversations.css";

export type ConversationItem = {
  key: string;
  label: ReactNode;
  description?: ReactNode;
  group?: string;
  timestamp?: ReactNode;
  unread?: boolean | number;
  disabled?: boolean;
};

export type ConversationsProps = Omit<HTMLAttributes<HTMLDivElement>, "onChange"> & {
  items?: ConversationItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onActiveChange?: (key: string) => void;
  title?: ReactNode;
  emptyText?: ReactNode;
};

const DEFAULT_ITEMS: ConversationItem[] = [
  {
    key: "c1",
    label: "产品需求澄清",
    description: "把 RICH 四段落到组件目录…",
    timestamp: "刚刚",
    unread: 2,
  },
  {
    key: "c2",
    label: "代码审查助手",
    description: "JWT 校验路径风险点",
    timestamp: "昨天",
  },
  {
    key: "c3",
    label: "周报草稿",
    description: "本周完成项与阻塞",
    timestamp: "周一",
    group: "归档",
  },
];

export function Conversations({
  items = DEFAULT_ITEMS,
  activeKey,
  defaultActiveKey,
  onActiveChange,
  title = "会话",
  emptyText = "暂无会话",
  className = "",
  ...props
}: ConversationsProps) {
  const [uncontrolled, setUncontrolled] = useState(
    defaultActiveKey ?? items[0]?.key ?? "",
  );
  const current = activeKey ?? uncontrolled;

  const setActive = (key: string) => {
    if (activeKey === undefined) setUncontrolled(key);
    onActiveChange?.(key);
  };

  const groups = groupItems(items);

  return (
    <div
      className={["aui-conversations", className].filter(Boolean).join(" ")}
      {...props}
    >
      {title ? <div className="aui-conversations__title">{title}</div> : null}
      {items.length === 0 ? (
        <div className="aui-conversations__empty">{emptyText}</div>
      ) : (
        <div className="aui-conversations__body">
          {groups.map((group) => (
            <div key={group.name || "__default"} className="aui-conversations__group">
              {group.name ? (
                <div className="aui-conversations__group-label">{group.name}</div>
              ) : null}
              <ul className="aui-conversations__list" role="listbox" aria-label={String(title)}>
                {group.items.map((item) => {
                  const active = item.key === current;
                  const unreadLabel =
                    typeof item.unread === "number"
                      ? item.unread
                      : item.unread
                        ? ""
                        : null;
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={active}
                        disabled={item.disabled}
                        className={[
                          "aui-conversations__item",
                          active ? "aui-conversations__item--active" : "",
                          item.disabled ? "aui-conversations__item--disabled" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => setActive(item.key)}
                      >
                        <span className="aui-conversations__main">
                          <span className="aui-conversations__label">{item.label}</span>
                          {item.description ? (
                            <span className="aui-conversations__desc">{item.description}</span>
                          ) : null}
                        </span>
                        <span className="aui-conversations__meta">
                          {item.timestamp ? (
                            <span className="aui-conversations__time">{item.timestamp}</span>
                          ) : null}
                          {item.unread ? (
                            <span
                              className={[
                                "aui-conversations__badge",
                                unreadLabel === "" ? "aui-conversations__badge--dot" : "",
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              {unreadLabel}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function groupItems(items: ConversationItem[]) {
  const map = new Map<string, ConversationItem[]>();
  for (const item of items) {
    const name = item.group ?? "";
    const list = map.get(name) ?? [];
    list.push(item);
    map.set(name, list);
  }
  return [...map.entries()].map(([name, groupItemsList]) => ({
    name,
    items: groupItemsList,
  }));
}
