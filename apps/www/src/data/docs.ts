export type PropDoc = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type LibraryDoc = {
  importName: string;
  packageName: "@aui/react";
  code: string;
  props: PropDoc[];
};

function doc(
  importName: string,
  code: string,
  props: PropDoc[] = [{ name: "className", type: "string", description: "附加到根元素的 class。" }],
): LibraryDoc {
  return { importName, packageName: "@aui/react", code, props };
}

const css = `import "@aui/react/styles.css";`;

export const LIBRARY_DOCS: Record<string, LibraryDoc> = {
  "thinking-state": doc(
    "ThinkingState",
    `import { ThinkingState } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <ThinkingState label="思考中" />;\n}`,
    [
      { name: "label", type: "string", defaultValue: '"思考中"', description: "思考状态展示文案。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  "thinking-reasoning": doc(
    "ThinkingReasoning",
    `import { ThinkingReasoning } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <ThinkingReasoning label="已思考" durationLabel="5 秒">\n      <p>推理细节…</p>\n    </ThinkingReasoning>\n  );\n}`,
    [
      { name: "label", type: "string", defaultValue: '"已思考"', description: "标题文案。" },
      { name: "durationLabel", type: "string", defaultValue: '"5 秒"', description: "耗时展示。" },
      { name: "defaultOpen", type: "boolean", defaultValue: "true", description: "默认是否展开。" },
      { name: "children", type: "ReactNode", description: "推理内容。" },
    ],
  ),
  orbs: doc(
    "Orb / Orbs",
    `import { Orb, Orbs } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <>\n      <Orb variant="ring" />\n      <Orbs />\n    </>\n  );\n}`,
    [
      { name: "variant", type: "OrbVariant", defaultValue: '"dots"', description: "单个光球样式。" },
      { name: "variants", type: "OrbVariant[]", description: "Orbs 展示的变体列表。" },
    ],
  ),
  "audio-waves": doc(
    "AudioWaves",
    `import { AudioWaves } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <AudioWaves active />;\n}`,
    [
      { name: "active", type: "boolean", defaultValue: "true", description: "是否播放波形动画。" },
      { name: "heights", type: "number[]", description: "自定义柱高。" },
    ],
  ),
  "image-generation": doc(
    "ImageGeneration",
    `import { ImageGeneration } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <ImageGeneration label="生成中…" />;\n}`,
    [
      { name: "label", type: "string", defaultValue: '"生成中…"', description: "底部状态文案。" },
      { name: "sizeLabel", type: "string", defaultValue: '"1024 × 1024"', description: "尺寸文案。" },
    ],
  ),
  "agent-runs": doc(
    "AgentRuns",
    `import { AgentRuns } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <AgentRuns\n      steps={[\n        { label: "制定计划", status: "done" },\n        { label: "编辑文件", status: "running" },\n      ]}\n    />\n  );\n}`,
    [{ name: "steps", type: "AgentRunStep[]", description: "步骤列表：done / running / pending。" }],
  ),
  "text-response": doc(
    "TextResponse",
    `import { TextResponse } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <TextResponse>助手回复内容，支持 <code>行内代码</code>。</TextResponse>;\n}`,
    [{ name: "children", type: "ReactNode", description: "回复内容。" }],
  ),
  "streaming-text": doc(
    "StreamingText",
    `import { StreamingText } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <StreamingText showCursor>流式输出中</StreamingText>;\n}`,
    [
      { name: "children", type: "ReactNode", description: "当前已输出文本。" },
      { name: "showCursor", type: "boolean", defaultValue: "true", description: "是否显示闪烁光标。" },
    ],
  ),
  "code-block": doc(
    "CodeBlock",
    `import { CodeBlock } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <CodeBlock language="typescript" code={"const x = 1;"} />;\n}`,
    [
      { name: "language", type: "string", defaultValue: '"typescript"', description: "语言标签。" },
      { name: "code", type: "string", description: "代码内容。" },
    ],
  ),
  "inline-citations": doc(
    "InlineCitations",
    `import { InlineCitations, CitationMark } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <InlineCitations\n      sources={[{\n        id: 1,\n        label: "来源文档",\n      }]}\n    >\n      结论陈述<CitationMark index={1} />\n    </InlineCitations>\n  );\n}`,
    [
      { name: "sources", type: "CitationSource[]", description: "底部来源列表。" },
      { name: "children", type: "ReactNode", description: "带上标的正文。" },
    ],
  ),
  "task-list": doc(
    "TaskList",
    `import { TaskList } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <TaskList\n      items={[\n        { label: "定位问题", status: "done" },\n        { label: "修复", status: "running" },\n      ]}\n    />\n  );\n}`,
    [
      { name: "title", type: "string", defaultValue: '"待办"', description: "标题。" },
      { name: "items", type: "TaskItem[]", description: "待办项。" },
    ],
  ),
  "data-table": doc(
    "DataTable",
    `import { DataTable } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <DataTable\n      columns={["模型", "延迟"]}\n      rows={[["Flash", "180ms"]]}\n    />\n  );\n}`,
    [
      { name: "columns", type: "string[]", description: "表头。" },
      { name: "rows", type: "(string|number)[][]", description: "数据行。" },
    ],
  ),
  "message-actions": doc(
    "MessageActions",
    `import { MessageActions } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <MessageActions\n      meta={[\n        { label: "30s" },\n        { label: "2:59" },\n      ]}\n      onAction={(id) => console.log(id)}\n    />\n  );\n}`,
    [
      { name: "variant", type: '"footnote" | "pill"', defaultValue: '"footnote"', description: "footnote 为图标脚注；pill 为胶囊文字按钮。" },
      { name: "actions", type: "MessageAction[]", description: "操作项；footnote 默认复制 / 赞 / 踩，并按 id 映射内置图标。" },
      { name: "meta", type: "MessageActionsMetaItem[] | ReactNode", description: "右侧脚注元信息（仅 footnote），如耗时、时间。" },
      { name: "onAction", type: "(id: string) => void", description: "点击操作回调。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  "reasoning-effort": doc(
    "ReasoningEffort",
    `import { ReasoningEffort } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <ReasoningEffort defaultValue="medium" onChange={console.log} />;\n}`,
    [
      { name: "value", type: '"low"|"medium"|"high"', description: "受控值。" },
      { name: "defaultValue", type: "ReasoningLevel", defaultValue: '"medium"', description: "默认强度。" },
      { name: "onChange", type: "(v) => void", description: "变更回调。" },
    ],
  ),
  "secure-input": doc(
    "SecureInput",
    `import { SecureInput } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <SecureInput onChange={console.log} />;\n}`,
    [
      { name: "value", type: "string", description: "受控值。" },
      { name: "onChange", type: "(value: string) => void", description: "输入回调。" },
    ],
  ),
  "voice-chat": doc(
    "VoiceChat",
    `import { VoiceChat } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <VoiceChat defaultListening onListeningChange={console.log} />;\n}`,
    [
      { name: "listening", type: "boolean", description: "受控聆听态。" },
      { name: "onListeningChange", type: "(v: boolean) => void", description: "状态回调。" },
    ],
  ),
  "ai-bot-avatar": doc(
    "BotAvatar / BotAvatars",
    `import { BotAvatar, BotAvatars } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <>\n      <BotAvatar glyph="✦" />\n      <BotAvatars />\n    </>\n  );\n}`,
    [
      { name: "glyph", type: "string", defaultValue: '"✦"', description: "头像符号。" },
      { name: "glyphs", type: "string[]", description: "BotAvatars 符号列表。" },
    ],
  ),
  bubble: doc(
    "Bubble",
    `import { Bubble } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <Bubble\n      content="Hello World"\n      header="AUI"\n      avatar={<span>AI</span>}\n      typing={{ effect: "fade-in" }}\n    />\n  );\n}`,
    [
      { name: "content", type: "ReactNode | string", description: "聊天内容。" },
      { name: "placement", type: "`start` | `end`", defaultValue: '"start"', description: "气泡左右位置。" },
      { name: "variant", type: "`filled` | `outlined` | `shadow` | `borderless`", defaultValue: '"filled"', description: "气泡样式变体。" },
      { name: "shape", type: "`default` | `round` | `corner`", defaultValue: '"default"', description: "气泡形状。" },
      { name: "loading", type: "boolean", defaultValue: "false", description: "加载状态。" },
      { name: "typing", type: "boolean | BubbleAnimationOption", defaultValue: "false", description: "打字 / 淡入动画。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  "ai-agent-input": doc(
    "Sender",
    `import { Sender } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <Sender\n      onSubmit={(payload) => {\n        console.log(payload.message);\n      }}\n    />\n  );\n}`,
    [
      { name: "onSubmit", type: "(payload) => void", description: "发送回调。" },
      { name: "loading", type: "boolean", description: "加载 / 停止态。" },
      { name: "compact", type: "boolean", defaultValue: "false", description: "紧凑布局。" },
      { name: "skillLabel", type: "string | null", defaultValue: '"写作助手"', description: "技能芯片。" },
    ],
  ),
  "input-cabin-pro": doc(
    "InputCabinPro",
    `import { InputCabinPro } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <InputCabinPro\n      coworkerLabel="工作台同事"\n      onSubmit={(payload) => {\n        console.log(payload.message, payload.mode, payload.model);\n      }}\n    />\n  );\n}`,
    [
      { name: "onSubmit", type: "(payload) => void", description: "发送回调，含 message / mode / model / attachments / skill。" },
      { name: "loading", type: "boolean", description: "生成中时显示停止按钮。" },
      { name: "compact", type: "boolean", defaultValue: "false", description: "隐藏模式与模型等扩展控件。" },
      { name: "mode", type: "InputCabinMode", description: "审批模式：discuss / interactive / auto-approve / bypass-approvals。" },
      { name: "model", type: "string", description: "当前模型名称。" },
      { name: "coworkerLabel", type: "string | null", defaultValue: '"工作台同事"', description: "工具栏同事标签。" },
      { name: "recording", type: "boolean", description: "语音录制态，展示波形。" },
      { name: "placeholder", type: "string", description: "草稿区占位文案。" },
    ],
  ),
  "approval-card": doc(
    "ApprovalCard",
    `import { ApprovalCard } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <ApprovalCard\n      title="允许写入 auth.ts？"\n      onApprove={() => {}}\n      onReject={() => {}}\n    />\n  );\n}`,
    [
      { name: "title", type: "string", description: "标题。" },
      { name: "description", type: "string", description: "说明。" },
      { name: "onApprove", type: "() => void", description: "批准回调。" },
      { name: "onReject", type: "() => void", description: "拒绝回调。" },
    ],
  ),
  "context-meter": doc(
    "ContextMeter",
    `import { ContextMeter } from "@aui/react";\n${css}\n\nexport function Example() {\n  return <ContextMeter value={68} usedLabel="136k" totalLabel="200k tokens" />;\n}`,
    [
      { name: "value", type: "number", defaultValue: "68", description: "占用百分比 0–100。" },
      { name: "usedLabel", type: "string", description: "已用文案。" },
      { name: "totalLabel", type: "string", description: "总量文案。" },
    ],
  ),
  welcome: doc(
    "Welcome",
    `import { Welcome } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <Welcome\n      icon="✦"\n      title="你好，我是 AUI 助手"\n      description="可以从提示开始，或直接输入你想做的事。"\n    />\n  );\n}`,
    [
      { name: "icon", type: "ReactNode", description: "标题上方的图标 / 标识。" },
      { name: "title", type: "ReactNode", description: "欢迎标题。" },
      { name: "description", type: "ReactNode", description: "说明文案。" },
      { name: "extra", type: "ReactNode", description: "额外操作区（按钮、链接等）。" },
      { name: "variant", type: '"default" | "compact"', defaultValue: '"default"', description: "布局密度。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  prompts: doc(
    "Prompts",
    `import { Prompts } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <Prompts\n      title="试试这些"\n      onItemClick={(item) => console.log(item.label)}\n    />\n  );\n}`,
    [
      { name: "items", type: "PromptItem[]", description: "提示词项：label / description / icon / disabled。" },
      { name: "title", type: "ReactNode", description: "分组标题。" },
      { name: "layout", type: '"grid" | "list" | "wrap"', defaultValue: '"grid"', description: "网格、列表或芯片换行。" },
      { name: "onItemClick", type: "(item) => void", description: "点击提示词回调。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  conversations: doc(
    "Conversations",
    `import { Conversations } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <Conversations\n      defaultActiveKey="c1"\n      onActiveChange={(key) => console.log(key)}\n    />\n  );\n}`,
    [
      { name: "items", type: "ConversationItem[]", description: "会话项：key / label / description / group / unread。" },
      { name: "activeKey", type: "string", description: "受控激活 key。" },
      { name: "defaultActiveKey", type: "string", description: "非受控默认激活 key。" },
      { name: "onActiveChange", type: "(key: string) => void", description: "切换会话回调。" },
      { name: "title", type: "ReactNode", defaultValue: '"会话"', description: "列表标题。" },
      { name: "emptyText", type: "ReactNode", description: "空态文案。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  "aui-provider": doc(
    "AuiProvider",
    `import { AuiProvider, Welcome } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <AuiProvider density="comfortable" theme={{ accent: "#0b0d12" }}>\n      <Welcome title="已接入主题" />\n    </AuiProvider>\n  );\n}`,
    [
      { name: "density", type: '"comfortable" | "compact"', defaultValue: '"comfortable"', description: "布局密度，影响间距与侧栏默认宽度。" },
      { name: "theme", type: "AuiThemeTokens", description: "覆盖 accent / bg / border / text 等 CSS 变量。" },
      { name: "children", type: "ReactNode", description: "应用内容。" },
      { name: "className", type: "string", description: "附加到根元素的 class。" },
    ],
  ),
  "chat-layout": doc(
    "ChatLayout",
    `import { ChatLayout, Conversations, ChatPanel } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <ChatLayout\n      style={{ height: 480 }}\n      sidebar={<Conversations />}\n    >\n      <ChatPanel header="对话">主区内容</ChatPanel>\n    </ChatLayout>\n  );\n}`,
    [
      { name: "sidebar", type: "ReactNode", description: "侧栏内容，通常放 Conversations。" },
      { name: "children", type: "ReactNode", description: "主区内容，通常放 ChatPanel。" },
      { name: "sidebarPlacement", type: '"start" | "end"', defaultValue: '"start"', description: "侧栏位置。" },
      { name: "sidebarWidth", type: "number | string", description: "侧栏宽度，数字按 px。" },
      { name: "fill", type: "boolean", defaultValue: "true", description: "是否撑满父级高度。" },
      { name: "bordered", type: "boolean", defaultValue: "true", description: "是否显示外边框。" },
    ],
  ),
  "chat-panel": doc(
    "ChatPanel",
    `import { ChatPanel, Welcome, Prompts, InputCabinPro } from "@aui/react";\n${css}\n\nexport function Example() {\n  return (\n    <ChatPanel\n      style={{ height: 480 }}\n      header="新对话"\n      isEmpty\n      empty={\n        <>\n          <Welcome />\n          <Prompts layout="wrap" />\n        </>\n      }\n      footer={<InputCabinPro compact coworkerLabel={null} />}\n    />\n  );\n}`,
    [
      { name: "header", type: "ReactNode", description: "顶部栏。" },
      { name: "footer", type: "ReactNode", description: "底部固定区，通常放输入组件。" },
      { name: "empty", type: "ReactNode", description: "空态内容（Welcome / Prompts）。" },
      { name: "isEmpty", type: "boolean", description: "强制空态；未传时 children 为 null 则显示 empty。" },
      { name: "children", type: "ReactNode", description: "消息列表等内容。" },
    ],
  ),
  "assistant-drawer": doc(
    "AssistantDrawer",
    `import { useState } from "react";\nimport { AssistantDrawer, Bubble, InputCabinPro } from "@aui/react";\n${css}\n\nexport function Example() {\n  const [open, setOpen] = useState(true);\n  return (\n    <AssistantDrawer\n      open={open}\n      onClose={() => setOpen(false)}\n      title="AUI 助手"\n      description="边看内容边对话"\n      footer={<InputCabinPro compact coworkerLabel={null} />}\n    >\n      <Bubble content="有什么可以帮你？" avatar={<span>AI</span>} />\n    </AssistantDrawer>\n  );\n}`,
    [
      { name: "open", type: "boolean", defaultValue: "false", description: "是否展开。" },
      { name: "onClose", type: "() => void", description: "关闭回调（遮罩 / Esc / 关闭按钮）。" },
      { name: "title", type: "ReactNode", description: "标题。" },
      { name: "description", type: "ReactNode", description: "副标题说明。" },
      { name: "placement", type: '"start" | "end"', defaultValue: '"end"', description: "抽屉方向。" },
      { name: "width", type: "number | string", description: "抽屉宽度。" },
      { name: "footer", type: "ReactNode", description: "底部输入区。" },
      { name: "mask", type: "boolean", defaultValue: "true", description: "是否显示遮罩。" },
      { name: "maskClosable", type: "boolean", defaultValue: "true", description: "点击遮罩是否关闭。" },
      { name: "children", type: "ReactNode", description: "消息等内容。" },
    ],
  ),
};

export function isLibraryComponent(slug: string) {
  return Boolean(LIBRARY_DOCS[slug]);
}

export const SLUG_IMPORT_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(LIBRARY_DOCS).map(([slug, d]) => [slug, d.importName.split(" / ")[0]!.trim()]),
);
