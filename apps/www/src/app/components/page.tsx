import type { Metadata } from "next";
import { ComponentsOverview } from "@/components/docs/ComponentsOverview";

export const metadata: Metadata = {
  title: "组件总览 · AUI",
  description:
    "浏览全部面向 AI 智能体的 UI 组件：思考状态、工具调用、流式文本、表格、输入对话与控制标识。",
};

export default function ComponentsPage() {
  return <ComponentsOverview />;
}
