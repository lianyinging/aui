"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ReactNode,
  type UIEvent,
} from "react";
import { BubbleDivider, BubbleRoot, BubbleSystem } from "./Bubble";
import type {
  BubbleItemType,
  BubbleListProps,
  BubbleListRef,
  BubbleScrollToOptions,
  RoleConfig,
  RoleType,
} from "./types";

function resolveRole(
  roles: RoleType | undefined,
  item: BubbleItemType,
  index: number,
): RoleConfig {
  if (!roles) return {};
  if (typeof roles === "function") return roles(item, index) ?? {};
  return roles[item.role ?? ""] ?? {};
}

function resolveTyping(
  roleTyping: RoleConfig["typing"],
  item: BubbleItemType,
): BubbleItemType["typing"] {
  if (item.typing !== undefined) return item.typing;
  if (typeof roleTyping === "function") {
    return (
      roleTyping(item.content, {
        key: item.key,
        status: item.status,
        extraInfo: item.extraInfo,
      }) || false
    );
  }
  return roleTyping;
}

export const BubbleList = forwardRef<BubbleListRef, BubbleListProps>(
  function BubbleList(
    {
      className = "",
      style,
      autoScroll = true,
      items = [],
      roles,
      role,
      classNames,
      styles,
      onScroll,
    },
    ref,
  ) {
    const rootRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const roleMap = roles ?? role;

    useImperativeHandle(ref, () => ({
      get nativeElement() {
        return rootRef.current;
      },
      get scrollBoxNativeElement() {
        return scrollRef.current;
      },
      scrollTo(options: BubbleScrollToOptions) {
        const box = scrollRef.current;
        if (!box) return;
        const behavior = options.behavior ?? "smooth";
        if (options.key != null) {
          const el = box.querySelector<HTMLElement>(
            `[data-bubble-key="${CSS.escape(String(options.key))}"]`,
          );
          el?.scrollIntoView({
            behavior,
            block: options.block ?? "nearest",
          });
          return;
        }
        let top = 0;
        if (options.top === "bottom") top = box.scrollHeight;
        else if (options.top === "top") top = 0;
        else if (typeof options.top === "number") top = options.top;
        box.scrollTo({ top: top + (options.offset ?? 0), behavior });
      },
    }));

    useEffect(() => {
      if (!autoScroll) return;
      const box = scrollRef.current;
      if (!box) return;
      box.scrollTop = box.scrollHeight;
    }, [autoScroll, items]);

    const handleScroll = (e: UIEvent<HTMLDivElement>) => {
      onScroll?.(e);
    };

    return (
      <div
        ref={rootRef}
        className={["aui-bubble-list", className, classNames?.root]
          .filter(Boolean)
          .join(" ")}
        style={{ ...style, ...styles?.root }}
      >
        <div
          ref={scrollRef}
          className={["aui-bubble-list__scroll", classNames?.scroll]
            .filter(Boolean)
            .join(" ")}
          style={styles?.scroll}
          onScroll={handleScroll}
        >
          {items.map((item, index) => {
            const merged = resolveRole(roleMap, item, index);
            const {
              key,
              role: _role,
              status,
              extraInfo,
              ...itemProps
            } = item;

            if (item.role === "system") {
              return (
                <div
                  key={key}
                  data-bubble-key={key}
                  className={classNames?.system}
                  style={styles?.system}
                >
                  <BubbleSystem
                    content={item.content as ReactNode}
                    variant={item.variant}
                    shape={item.shape}
                  />
                </div>
              );
            }

            if (item.role === "divider") {
              return (
                <div
                  key={key}
                  data-bubble-key={key}
                  className={classNames?.divider}
                  style={styles?.divider}
                >
                  <BubbleDivider content={item.content as ReactNode} />
                </div>
              );
            }

            const typing = resolveTyping(merged.typing, item);

            return (
              <div
                key={key}
                data-bubble-key={key}
                className={["aui-bubble-list__item", classNames?.bubble]
                  .filter(Boolean)
                  .join(" ")}
                style={styles?.bubble}
              >
                <BubbleRoot
                  {...merged}
                  {...itemProps}
                  typing={typing}
                  info={{ key, status, extraInfo }}
                  classNames={classNames}
                  styles={styles}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
