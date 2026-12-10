export type ComponentTier = "free" | "pro";

export type CatalogComponent = {
  slug: string;
  /** English / component id shown in sidebar, e.g. Bubble */
  enName: string;
  /** Chinese label, e.g. 对话气泡 */
  name: string;
  variants: number;
  tier: ComponentTier;
  category: string;
  description: string;
};

export type CatalogSection = {
  id: string;
  title: string;
  components: CatalogComponent[];
};

/** Sidebar / overview order aligned with Ant Design X RICH stages. */
export const CATALOG: CatalogSection[] = [
  {
    id: "layout",
    title: "布局",
    components: [
      {
        slug: "aui-provider",
        enName: "AuiProvider",
        name: "全局配置",
        variants: 2,
        tier: "free",
        category: "布局",
        description: "提供主题 token、密度与全局上下文，包裹应用根节点。可通过 @aui/react 安装使用。",
      },
      {
        slug: "chat-layout",
        enName: "ChatLayout",
        name: "聊天布局",
        variants: 3,
        tier: "free",
        category: "布局",
        description: "左会话列表 + 右主对话区的全页布局壳。可通过 @aui/react 安装使用。",
      },
      {
        slug: "chat-panel",
        enName: "ChatPanel",
        name: "对话主区",
        variants: 3,
        tier: "free",
        category: "布局",
        description: "上标题、中消息滚动、下输入固定；支持空态欢迎区。可通过 @aui/react 安装使用。",
      },
      {
        slug: "assistant-drawer",
        enName: "AssistantDrawer",
        name: "侧边助手",
        variants: 3,
        tier: "free",
        category: "布局",
        description: "嵌在业务页旁的抽屉式助手壳：标题、消息区与底部输入。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "conversation",
    title: "会话容器",
    components: [
      {
        slug: "bubble",
        enName: "Bubble",
        name: "对话气泡",
        variants: 9,
        tier: "free",
        category: "会话容器",
        description: "用于聊天的气泡组件，支持头像、加载、变体与气泡列表。可通过 @aui/react 安装使用。",
      },
      {
        slug: "conversations",
        enName: "Conversations",
        name: "会话列表",
        variants: 3,
        tier: "free",
        category: "会话容器",
        description: "多会话切换列表：标题、摘要、激活态与未读提示。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "wakeup",
    title: "唤醒",
    components: [
      {
        slug: "welcome",
        enName: "Welcome",
        name: "欢迎态",
        variants: 3,
        tier: "free",
        category: "唤醒",
        description: "空态欢迎区：标题、说明与可选操作，建立智能体第一印象。可通过 @aui/react 安装使用。",
      },
      {
        slug: "prompts",
        enName: "Prompts",
        name: "提示词",
        variants: 4,
        tier: "free",
        category: "唤醒",
        description: "可点击的提示词卡片 / 芯片，引导用户快速发起意图。可通过 @aui/react 安装使用。",
      },
      {
        slug: "orbs",
        enName: "Orbs",
        name: "状态光球",
        variants: 25,
        tier: "free",
        category: "唤醒",
        description: "紧凑的活动指示器，表达智能体当前状态。可通过 @aui/react 安装使用。",
      },
      {
        slug: "ai-bot-avatar",
        enName: "AiBotAvatar",
        name: "AI 头像",
        variants: 5,
        tier: "free",
        category: "唤醒",
        description: "多风格智能体头像标识。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "express-input",
    title: "表达 · 输入",
    components: [
      {
        slug: "ai-agent-input",
        enName: "AiAgentInput",
        name: "智能体输入框",
        variants: 4,
        tier: "free",
        category: "表达 · 输入",
        description: "支持技能、词槽、开关与附件的对话输入。可通过 @aui/react 安装使用。",
      },
      {
        slug: "input-cabin-pro",
        enName: "InputCabinPro",
        name: "输入仓",
        variants: 4,
        tier: "free",
        category: "表达 · 输入",
        description:
          "WorkBench 风格对话输入仓：附件、审批模式、同事标签、模型选择、语音与发送停止。可通过 @aui/react 安装使用。",
      },
      {
        slug: "secure-input",
        enName: "SecureInput",
        name: "安全输入",
        variants: 5,
        tier: "free",
        category: "表达 · 输入",
        description: "用于密钥等敏感信息的安全输入框。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "express-voice",
    title: "表达 · 语音",
    components: [
      {
        slug: "voice-chat",
        enName: "VoiceChat",
        name: "语音对话",
        variants: 1,
        tier: "free",
        category: "表达 · 语音",
        description: "语音通话式交互与聆听状态。可通过 @aui/react 安装使用。",
      },
      {
        slug: "audio-waves",
        enName: "AudioWaves",
        name: "音频波形",
        variants: 4,
        tier: "free",
        category: "表达 · 语音",
        description: "语音输入时的波形动效与麦克风切换。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "confirm-process",
    title: "确认 · 过程",
    components: [
      {
        slug: "thinking-state",
        enName: "ThinkingState",
        name: "思考状态",
        variants: 1,
        tier: "free",
        category: "确认 · 过程",
        description: "用微光文字提示智能体正在处理请求。可通过 @aui/react 安装使用。",
      },
      {
        slug: "thinking-reasoning",
        enName: "ThinkingReasoning",
        name: "思考 + 推理",
        variants: 5,
        tier: "free",
        category: "确认 · 过程",
        description: "可折叠的思考过程块，展示推理细节与耗时。可通过 @aui/react 安装使用。",
      },
      {
        slug: "agent-runs",
        enName: "AgentRuns",
        name: "智能体运行",
        variants: 6,
        tier: "free",
        category: "确认 · 过程",
        description: "展示多步骤任务的执行进度与状态。可通过 @aui/react 安装使用。",
      },
      {
        slug: "image-generation",
        enName: "ImageGeneration",
        name: "图像处理",
        variants: 1,
        tier: "free",
        category: "确认 · 过程",
        description: "图像生成中的占位与进度展示。可通过 @aui/react 安装使用。",
      },
      {
        slug: "reasoning-effort",
        enName: "ReasoningEffort",
        name: "推理强度",
        variants: 5,
        tier: "free",
        category: "确认 · 过程",
        description: "低 / 中 / 高推理强度切换控件。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "confirm-approval",
    title: "确认 · 审批",
    components: [
      {
        slug: "approval-card",
        enName: "ApprovalCard",
        name: "审批卡片",
        variants: 5,
        tier: "free",
        category: "确认 · 审批",
        description: "批准或拒绝智能体敏感操作的确认卡。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "feedback-actions",
    title: "反馈 · 操作",
    components: [
      {
        slug: "message-actions",
        enName: "MessageActions",
        name: "消息操作",
        variants: 5,
        tier: "free",
        category: "反馈 · 操作",
        description: "消息下方的图标脚注：复制、反馈，以及耗时等元信息。可通过 @aui/react 安装使用。",
      },
      {
        slug: "task-list",
        enName: "TaskList",
        name: "待办列表",
        variants: 5,
        tier: "free",
        category: "反馈 · 操作",
        description: "智能体维护的待办：完成、进行中与待处理。可通过 @aui/react 安装使用。",
      },
      {
        slug: "context-meter",
        enName: "ContextMeter",
        name: "上下文用量",
        variants: 5,
        tier: "free",
        category: "反馈 · 操作",
        description: "展示上下文窗口占用比例的仪表。可通过 @aui/react 安装使用。",
      },
    ],
  },
  {
    id: "feedback-result",
    title: "反馈 · 结果",
    components: [
      {
        slug: "text-response",
        enName: "TextResponse",
        name: "文本回复",
        variants: 1,
        tier: "free",
        category: "反馈 · 结果",
        description: "标准助手回复的排版与行内代码样式。可通过 @aui/react 安装使用。",
      },
      {
        slug: "streaming-text",
        enName: "StreamingText",
        name: "流式文本",
        variants: 1,
        tier: "free",
        category: "反馈 · 结果",
        description: "打字机式流式输出与闪烁光标。可通过 @aui/react 安装使用。",
      },
      {
        slug: "code-block",
        enName: "CodeBlock",
        name: "代码块",
        variants: 5,
        tier: "free",
        category: "反馈 · 结果",
        description: "带语言标签与一键复制的代码展示。可通过 @aui/react 安装使用。",
      },
      {
        slug: "data-table",
        enName: "DataTable",
        name: "数据表格",
        variants: 6,
        tier: "free",
        category: "反馈 · 结果",
        description: "用于结构化对比与结果展示的表格。可通过 @aui/react 安装使用。",
      },
      {
        slug: "inline-citations",
        enName: "InlineCitations",
        name: "行内引用",
        variants: 1,
        tier: "free",
        category: "反馈 · 结果",
        description: "上标引用标记与紧凑来源页脚。可通过 @aui/react 安装使用。",
      },
    ],
  },
];

export const ALL_COMPONENTS = CATALOG.flatMap((s) => s.components);

export function getComponent(slug: string) {
  return ALL_COMPONENTS.find((c) => c.slug === slug);
}

export function getSectionIdByCategory(category: string) {
  return CATALOG.find((s) => s.title === category)?.id;
}

export function getComponentNavLabel(component: CatalogComponent) {
  return `${component.enName} ${component.name}`;
}
