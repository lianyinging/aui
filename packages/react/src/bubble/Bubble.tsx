"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import "./bubble.css";
import type {
  BubbleAnimationOption,
  BubbleFooterPlacement,
  BubbleProps,
  BubbleRenderInfo,
  BubbleSlotRender,
  EditableBubbleOption,
} from "./types";

function resolveSlot<T>(
  slot: BubbleSlotRender<T> | undefined,
  content: T,
  info: BubbleRenderInfo,
): ReactNode {
  if (typeof slot === "function") return slot(content, info);
  return slot ?? null;
}

function normalizeTyping(
  typing: BubbleProps["typing"],
): BubbleAnimationOption | false {
  if (!typing) return false;
  if (typing === true) return { effect: "fade-in", step: 6, interval: 100, keepPrefix: true };
  return {
    effect: "fade-in",
    step: 6,
    interval: 100,
    keepPrefix: true,
    ...typing,
  };
}

function pickStep(step: number | [number, number] | undefined) {
  if (Array.isArray(step)) {
    const [min, max] = step;
    return Math.max(1, Math.floor(min + Math.random() * (max - min + 1)));
  }
  return Math.max(1, step ?? 6);
}

function DefaultAvatar() {
  return <span aria-hidden>AI</span>;
}

function LoadingDots() {
  return (
    <span className="aui-bubble__dots" aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}

function BubbleRoot<T = unknown>({
  className = "",
  style,
  classNames,
  styles,
  content,
  contentRender,
  messageRender,
  avatar,
  header,
  footer,
  footerPlacement = "outer-start",
  extra,
  loading = false,
  loadingRender,
  placement = "start",
  shape = "default",
  variant = "filled",
  streaming = false,
  typing = false,
  editable = false,
  info,
  onTyping,
  onTypingComplete,
  onEditConfirm,
  onEditCancel,
}: BubbleProps<T>) {
  const infoBag = {
    key: info?.key,
    status: info?.status,
    extraInfo: info?.extraInfo,
  };

  const stringContent = typeof content === "string" ? content : null;
  const typingOpt = normalizeTyping(typing);
  const [typed, setTyped] = useState(() => {
    if (!typingOpt || stringContent == null) return stringContent ?? "";
    return typingOpt.effect === "fade-in" ? stringContent : "";
  });
  const [typingDone, setTypingDone] = useState(!typingOpt || stringContent == null);
  const prevContentRef = useRef(stringContent ?? "");

  useEffect(() => {
    if (!typingOpt || stringContent == null) {
      setTyped(stringContent ?? "");
      setTypingDone(true);
      return;
    }

    if (typingOpt.effect === "fade-in") {
      setTyped(stringContent);
      setTypingDone(true);
      onTypingComplete?.(stringContent);
      return;
    }

    let start = 0;
    if (typingOpt.keepPrefix !== false) {
      const prev = prevContentRef.current;
      while (
        start < prev.length &&
        start < stringContent.length &&
        prev[start] === stringContent[start]
      ) {
        start += 1;
      }
    }

    setTyped(stringContent.slice(0, start));
    setTypingDone(false);
    let index = start;
    let timer: number | undefined;

    const tick = () => {
      const step = pickStep(typingOpt.step);
      index = Math.min(stringContent.length, index + step);
      const next = stringContent.slice(0, index);
      setTyped(next);
      onTyping?.(next, stringContent);
      if (index >= stringContent.length) {
        setTypingDone(true);
        onTypingComplete?.(stringContent);
        return;
      }
      timer = window.setTimeout(tick, typingOpt.interval ?? 100);
    };

    timer = window.setTimeout(tick, typingOpt.interval ?? 100);
    prevContentRef.current = stringContent;
    return () => {
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional on content/typing change
  }, [stringContent, typingOpt && typingOpt.effect, typingOpt && typingOpt.interval]);

  const editableOpt: EditableBubbleOption | false = editable
    ? editable === true
      ? { editing: true, okText: "确认", cancelText: "取消" }
      : { editing: false, okText: "确认", cancelText: "取消", ...editable }
    : false;

  const [draft, setDraft] = useState(stringContent ?? "");
  useEffect(() => {
    if (stringContent != null) setDraft(stringContent);
  }, [stringContent]);

  const renderedContent = useMemo(() => {
    if (loading) {
      return loadingRender ? (
        loadingRender()
      ) : (
        <span className="aui-bubble__loading">
          <LoadingDots />
        </span>
      );
    }

    if (editableOpt && editableOpt.editing) {
      return (
        <div className="aui-bubble__edit">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="编辑消息"
          />
          <div className="aui-bubble__edit-actions">
            <button type="button" onClick={() => onEditCancel?.()}>
              {editableOpt.cancelText}
            </button>
            <button
              type="button"
              data-primary="true"
              onClick={() => onEditConfirm?.(draft)}
            >
              {editableOpt.okText}
            </button>
          </div>
        </div>
      );
    }

    if (contentRender) return contentRender(content as T, infoBag);
    if (messageRender) return messageRender(content as T);
    if (stringContent != null && typingOpt && typingOpt.effect === "typing") {
      return typed;
    }
    if (content == null) return null;
    if (typeof content === "string" || typeof content === "number") return content;
    return content as ReactNode;
  }, [
    loading,
    loadingRender,
    editableOpt,
    draft,
    contentRender,
    messageRender,
    content,
    stringContent,
    typingOpt,
    typed,
    infoBag,
    onEditCancel,
    onEditConfirm,
  ]);

  const isInnerFooter =
    footerPlacement === "inner-start" || footerPlacement === "inner-end";
  const footerNode = resolveSlot(footer, content as T, infoBag);
  const headerNode = resolveSlot(header, content as T, infoBag);
  const avatarNode = resolveSlot(avatar, content as T, infoBag);
  const extraNode = resolveSlot(extra, content as T, infoBag);

  const rootClass = [
    "aui-bubble",
    `aui-bubble--${placement}`,
    `aui-bubble--${variant}`,
    `aui-bubble--shape-${shape}`,
    className,
    classNames?.root,
  ]
    .filter(Boolean)
    .join(" ");

  const contentClass = [
    "aui-bubble__content",
    typingOpt && typingOpt.effect === "typing" && !typingDone
      ? "aui-bubble__content--typing"
      : "",
    typingOpt && typingOpt.effect === "fade-in" ? "aui-bubble__content--fade-in" : "",
    streaming && !typingDone ? "aui-bubble__content--streaming" : "",
    classNames?.content,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass} style={{ ...style, ...styles?.root }}>
      {avatar !== undefined ? (
        <div
          className={["aui-bubble__avatar", classNames?.avatar].filter(Boolean).join(" ")}
          style={styles?.avatar}
        >
          {avatarNode ?? <DefaultAvatar />}
        </div>
      ) : null}

      <div
        className={["aui-bubble__body", classNames?.body].filter(Boolean).join(" ")}
        style={styles?.body}
      >
        {headerNode ? (
          <div
            className={["aui-bubble__header", classNames?.header].filter(Boolean).join(" ")}
            style={styles?.header}
          >
            {headerNode}
          </div>
        ) : null}

        <div className={contentClass} style={styles?.content}>
          {renderedContent}
          {isInnerFooter && footerNode ? (
            <div
              className={[
                "aui-bubble__footer",
                `aui-bubble__footer--${footerPlacement as BubbleFooterPlacement}`,
                classNames?.footer,
              ]
                .filter(Boolean)
                .join(" ")}
              style={styles?.footer}
            >
              {footerNode}
            </div>
          ) : null}
        </div>

        {!isInnerFooter && footerNode ? (
          <div
            className={[
              "aui-bubble__footer",
              `aui-bubble__footer--${footerPlacement}`,
              classNames?.footer,
            ]
              .filter(Boolean)
              .join(" ")}
            style={styles?.footer}
          >
            {footerNode}
          </div>
        ) : null}
      </div>

      {extraNode ? (
        <div
          className={["aui-bubble__extra", classNames?.extra].filter(Boolean).join(" ")}
          style={styles?.extra}
        >
          {extraNode}
        </div>
      ) : null}
    </div>
  );
}

export function BubbleSystem({
  className = "",
  style,
  content,
  variant = "shadow",
  shape = "round",
  classNames,
  styles,
}: import("./types").BubbleSystemProps) {
  return (
    <div
      className={[
        "aui-bubble-system",
        `aui-bubble-system--${variant}`,
        `aui-bubble-system--shape-${shape}`,
        className,
        classNames?.root,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...style, ...styles?.root }}
    >
      <div
        className={["aui-bubble-system__body", classNames?.body].filter(Boolean).join(" ")}
        style={styles?.body}
      >
        <div
          className={[
            "aui-bubble-system__content",
            classNames?.content,
          ]
            .filter(Boolean)
            .join(" ")}
          style={styles?.content}
        >
          {content}
        </div>
      </div>
    </div>
  );
}

export function BubbleDivider({
  className = "",
  style,
  content,
  type = "solid",
  classNames,
  styles,
}: import("./types").BubbleDividerProps) {
  return (
    <div
      className={[
        "aui-bubble-divider",
        `aui-bubble-divider--${type}`,
        className,
        classNames?.root,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...style, ...styles?.root }}
      role="separator"
    >
      {content != null ? (
        <span
          className={[
            "aui-bubble-divider__content",
            classNames?.content,
          ]
            .filter(Boolean)
            .join(" ")}
          style={styles?.content}
        >
          {content}
        </span>
      ) : null}
    </div>
  );
}

export { BubbleRoot };
