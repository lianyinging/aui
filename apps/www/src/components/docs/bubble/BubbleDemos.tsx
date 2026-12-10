"use client";

import { useState } from "react";
import { Bubble, MessageActions } from "@aui/react";

export function BubbleDemoBasic() {
  const text = "Hello World\nNext line\nTab\tindent";
  return (
    <Bubble
      content={text}
      typing={{ effect: "fade-in" }}
      header={<strong className="text-[13px]">AUI</strong>}
      avatar={<span>AI</span>}
      footer={
        <MessageActions
          meta={[
            { label: "2s" },
            { label: "2:59" },
          ]}
        />
      }
    />
  );
}

export function BubbleDemoLoading() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="flex w-full max-w-[560px] flex-col gap-4">
      <Bubble loading={loading} content="hello world !" avatar={<span>AI</span>} />
      <label className="flex items-center gap-2 text-[13px] text-ab-subtle">
        Loading state:
        <input
          type="checkbox"
          checked={loading}
          onChange={(e) => setLoading(e.target.checked)}
        />
      </label>
    </div>
  );
}

export function BubbleDemoVariantShape() {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <Bubble content="filled - default" />
        <Bubble content="filled - round" shape="round" />
        <Bubble content="filled - corner left" shape="corner" />
        <Bubble content="filled - corner right" shape="corner" placement="end" />
      </div>
      <div className="flex flex-wrap gap-3">
        <Bubble content="outlined - default" variant="outlined" />
        <Bubble content="outlined - round" variant="outlined" shape="round" />
        <Bubble content="outlined - corner left" variant="outlined" shape="corner" />
        <Bubble
          content="outlined - corner right"
          variant="outlined"
          shape="corner"
          placement="end"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Bubble content="shadow - default" variant="shadow" />
        <Bubble content="shadow - round" variant="shadow" shape="round" />
        <Bubble content="shadow - corner left" variant="shadow" shape="corner" />
        <Bubble
          content="shadow - corner right"
          variant="shadow"
          shape="corner"
          placement="end"
        />
      </div>
      <Bubble content="borderless bubble" variant="borderless" />
    </div>
  );
}

export function BubbleDemoPlacement() {
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-3">
      <Bubble content="align left" avatar={<span>U</span>} extra={<span>⋯</span>} />
      <Bubble
        content="align right"
        placement="end"
        avatar={<span>U</span>}
        extra={<span>⋯</span>}
      />
    </div>
  );
}

export function BubbleDemoHeader() {
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-3">
      <Bubble content="align left" header="header" avatar={<span>U</span>} />
      <Bubble
        content="align right"
        placement="end"
        header="header"
        avatar={<span>U</span>}
      />
    </div>
  );
}

export function BubbleDemoFooter() {
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-4">
      <Bubble
        content="outer footer"
        header="footer"
        avatar={<span>U</span>}
        footer={<MessageActions />}
      />
      <Bubble
        content="inner footer"
        placement="end"
        footerPlacement="inner-end"
        header="footer"
        avatar={<span>U</span>}
        footer={<MessageActions />}
      />
      <Bubble
        content="outer footer and align right"
        footerPlacement="outer-end"
        header="footer"
        avatar={<span>U</span>}
        footer={<MessageActions />}
      />
      <Bubble
        content="inner footer and align left"
        placement="end"
        footerPlacement="inner-start"
        header="footer"
        avatar={<span>U</span>}
        footer={<MessageActions />}
      />
    </div>
  );
}

export function BubbleDemoSystem() {
  return (
    <div className="flex w-full flex-col gap-3">
      <Bubble.System content="Hello, this is a system message" />
      <Bubble.System
        variant="outlined"
        shape="round"
        content="Hello, this is a system message · ok"
      />
      <Bubble.System
        variant="borderless"
        content="Hello, this is a system message · cancel"
      />
    </div>
  );
}

export function BubbleDemoDivider() {
  return (
    <div className="flex w-full max-w-[560px] flex-col gap-2">
      <Bubble content="message 1" />
      <Bubble.Divider content="Solid" />
      <Bubble content="message 2" />
      <Bubble.Divider content="Dashed" type="dashed" />
      <Bubble content="message 3" />
      <Bubble.Divider content="Dotted" type="dotted" />
      <Bubble content="message 4" />
      <Bubble.Divider content="Plain Text" type="plain" />
      <Bubble content="message 5" />
    </div>
  );
}

export function BubbleDemoList() {
  return (
    <div className="h-[420px] w-full max-w-[680px] overflow-hidden rounded-xl border border-ab-border bg-white">
      <Bubble.List
        style={{ height: "100%" }}
        roles={{
          ai: { placement: "start", variant: "borderless", avatar: <span>AI</span> },
          user: { placement: "end", avatar: <span>U</span> },
        }}
        items={[
          { key: "s1", role: "system", content: "今天 14:20" },
          { key: "u1", role: "user", content: "你好，帮我写一段介绍。" },
          {
            key: "a1",
            role: "ai",
            content: "好的。AUI 提供面向智能体场景的对话气泡、输入框与反馈组件。",
          },
          { key: "d1", role: "divider", content: "以下为新消息" },
          { key: "u2", role: "user", content: "再给一个加载示例。" },
          { key: "a2", role: "ai", loading: true, content: "" },
        ]}
      />
    </div>
  );
}

export const BUBBLE_DEMO_MAP = {
  basic: BubbleDemoBasic,
  loading: BubbleDemoLoading,
  "variant-shape": BubbleDemoVariantShape,
  placement: BubbleDemoPlacement,
  header: BubbleDemoHeader,
  footer: BubbleDemoFooter,
  system: BubbleDemoSystem,
  divider: BubbleDemoDivider,
  list: BubbleDemoList,
} as const;
