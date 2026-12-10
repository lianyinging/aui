import { LIBRARY_DOCS } from "./docs";

export type PageVariant = {
  id: string;
  name: string;
  tier: "free" | "pro";
};

export type CodeFile = {
  name: string;
  language: "tsx" | "css" | "ts";
  code: string;
};

export type ComponentPageMeta = {
  longDescription: string;
  variants: PageVariant[];
  files: CodeFile[];
};

const NAMED_PAGES: Record<string, Omit<ComponentPageMeta, "files"> & { files?: CodeFile[] }> = {
  "thinking-state": {
    longDescription: "用微光文字提示智能体正在处理请求，适合作为流式回复前的等待状态。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "thinking-reasoning": {
    longDescription:
      "可折叠的思考过程块：微光标签展开后展示推理细节，收起后汇总为「已思考 N 秒」。",
    variants: [
      { id: "collapsible", name: "可折叠", tier: "free" },
      { id: "tool-timeline", name: "工具时间线", tier: "free" },
      { id: "step-ticker", name: "步骤滚动", tier: "free" },
      { id: "elapsed-timer", name: "耗时计时", tier: "free" },
      { id: "sources-found", name: "来源发现", tier: "free" },
    ],
  },
  orbs: {
    longDescription: "一组紧凑的活动指示器，用不同动效表达智能体当前状态。",
    variants: [
      { id: "all", name: "全部", tier: "free" },
      { id: "dots", name: "圆点", tier: "free" },
      { id: "ring", name: "圆环", tier: "free" },
      { id: "bars", name: "音柱", tier: "free" },
      { id: "orbit", name: "轨道", tier: "free" },
    ],
  },
  "audio-waves": {
    longDescription: "语音输入时的波形动效，可与麦克风开关搭配使用。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "compact", name: "紧凑", tier: "free" },
      { id: "muted", name: "静音", tier: "free" },
      { id: "reactive", name: "响应式", tier: "free" },
    ],
  },
  "image-generation": {
    longDescription: "图像生成过程中的占位与进度展示。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "agent-runs": {
    longDescription: "展示多步骤任务的执行进度与状态。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "compact", name: "紧凑", tier: "free" },
    ],
  },
  "text-response": {
    longDescription: "标准助手回复的排版与行内代码样式。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "streaming-text": {
    longDescription: "打字机式流式输出与闪烁光标。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "code-block": {
    longDescription: "带语言标签与一键复制的代码展示。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "dark", name: "暗色", tier: "free" },
    ],
  },
  "inline-citations": {
    longDescription: "上标引用标记与紧凑来源页脚。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "task-list": {
    longDescription: "智能体维护的待办：完成、进行中与待处理。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "checklist", name: "清单", tier: "free" },
    ],
  },
  "data-table": {
    longDescription: "用于结构化对比与结果展示的表格。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "message-actions": {
    longDescription: "消息下方的图标脚注：复制、反馈，以及耗时等元信息。",
    variants: [
      { id: "default", name: "图标脚注", tier: "free" },
      { id: "pill", name: "胶囊文字", tier: "free" },
    ],
  },
  "reasoning-effort": {
    longDescription: "低 / 中 / 高推理强度切换控件。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "secure-input": {
    longDescription: "用于密钥等敏感信息的安全输入框。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "voice-chat": {
    longDescription: "语音通话式交互与聆听状态。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "ai-bot-avatar": {
    longDescription: "多风格智能体头像标识。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  bubble: {
    longDescription: "用于聊天的气泡组件，支持头像、加载态、变体形状与气泡列表。",
    variants: [
      { id: "basic", name: "基本", tier: "free" },
      { id: "loading", name: "加载中", tier: "free" },
      { id: "variant-shape", name: "变体和形状", tier: "free" },
      { id: "placement", name: "头像和位置", tier: "free" },
      { id: "list", name: "气泡列表", tier: "free" },
    ],
  },
  "ai-agent-input": {
    longDescription: "支持技能、词槽、开关与附件的对话输入。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "compact", name: "紧凑", tier: "free" },
    ],
  },
  "input-cabin-pro": {
    longDescription:
      "来自 WorkBench 桌面端的对话输入仓：圆角舱体、草稿区、附件芯片、审批模式、模型选择、语音波形与发送/停止态。支持 / 技能与 @ 文件引用。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "compact", name: "紧凑", tier: "free" },
      { id: "recording", name: "语音中", tier: "free" },
      { id: "running", name: "生成中", tier: "free" },
    ],
  },
  "approval-card": {
    longDescription: "批准或拒绝智能体敏感操作的确认卡。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  "context-meter": {
    longDescription: "展示上下文窗口占用比例的仪表。",
    variants: [{ id: "default", name: "默认", tier: "free" }],
  },
  welcome: {
    longDescription: "空态欢迎区：标题、说明与可选操作，建立智能体第一印象。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "extra", name: "附加操作", tier: "free" },
      { id: "compact", name: "紧凑", tier: "free" },
    ],
  },
  prompts: {
    longDescription: "可点击的提示词卡片 / 芯片，引导用户快速发起意图。",
    variants: [
      { id: "grid", name: "网格", tier: "free" },
      { id: "list", name: "列表", tier: "free" },
      { id: "wrap", name: "芯片", tier: "free" },
      { id: "with-welcome", name: "配合欢迎态", tier: "free" },
    ],
  },
  conversations: {
    longDescription: "多会话切换列表：标题、摘要、激活态与未读提示。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "controlled", name: "受控", tier: "free" },
      { id: "grouped", name: "分组", tier: "free" },
    ],
  },
  "aui-provider": {
    longDescription: "提供主题 token、密度与全局上下文，包裹应用根节点。",
    variants: [
      { id: "default", name: "默认", tier: "free" },
      { id: "theme", name: "自定义主题", tier: "free" },
    ],
  },
  "chat-layout": {
    longDescription: "左会话列表 + 右主对话区的全页布局壳。",
    variants: [
      { id: "default", name: "基本", tier: "free" },
      { id: "sidebar-end", name: "侧栏靠右", tier: "free" },
      { id: "width", name: "自定义宽度", tier: "free" },
    ],
  },
  "chat-panel": {
    longDescription: "上标题、中消息滚动、下输入固定；支持空态欢迎区。",
    variants: [
      { id: "default", name: "基本", tier: "free" },
      { id: "empty", name: "空态", tier: "free" },
      { id: "with-list", name: "气泡列表", tier: "free" },
    ],
  },
  "assistant-drawer": {
    longDescription: "嵌在业务页旁的抽屉式助手壳：标题、消息区与底部输入。",
    variants: [
      { id: "default", name: "基本", tier: "free" },
      { id: "controlled", name: "开关", tier: "free" },
      { id: "start", name: "左侧抽屉", tier: "free" },
    ],
  },
};

function filesForSlug(slug: string): CodeFile[] {
  const doc = LIBRARY_DOCS[slug];
  const importName = (doc?.importName ?? "Component").split(" / ")[0]!.trim();
  const code =
    doc?.code ??
    `import { ${importName} } from "@aui/react";
import "@aui/react/styles.css";

export function Example() {
  return <${importName} />;
}
`;

  return [
    {
      name: `${importName.replace(/\s+/g, "")}.tsx`,
      language: "tsx",
      code,
    },
  ];
}

export function getComponentPageMeta(
  slug: string,
  fallbackVariants = 1,
  fallbackDescription = "",
): ComponentPageMeta {
  const named = NAMED_PAGES[slug];
  if (named) {
    return {
      longDescription: named.longDescription,
      variants: named.variants,
      files: named.files ?? filesForSlug(slug),
    };
  }

  return {
    longDescription: fallbackDescription,
    variants: Array.from({ length: Math.max(1, fallbackVariants) }, (_, i) => ({
      id: `v${i + 1}`,
      name: i === 0 ? "默认" : `变体 ${i + 1}`,
      tier: "free" as const,
    })),
    files: filesForSlug(slug),
  };
}
