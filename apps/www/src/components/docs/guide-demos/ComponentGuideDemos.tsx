"use client";

import { useState, type ComponentType, type ReactNode } from "react";
import {
  ThinkingState,
  ThinkingReasoning,
  Orb,
  Orbs,
  AudioWaves,
  ImageGeneration,
  AgentRuns,
  TextResponse,
  StreamingText,
  CodeBlock,
  InlineCitations,
  CitationMark,
  TaskList,
  DataTable,
  MessageActions,
  ReasoningEffort,
  SecureInput,
  VoiceChat,
  BotAvatar,
  BotAvatars,
  Sender,
  InputCabinPro,
  ApprovalCard,
  ContextMeter,
  Welcome,
  Prompts,
  Conversations,
  AuiProvider,
  ChatLayout,
  ChatPanel,
  AssistantDrawer,
  Bubble,
} from "@aui/react";
import { BUBBLE_DEMO_MAP } from "@/components/docs/bubble/BubbleDemos";

function DemoFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`w-full max-w-[680px] ${className}`}>{children}</div>;
}

/* ── thinking-state ── */
const thinkingState = {
  basic: () => <ThinkingState label="思考中" />,
  custom: () => <ThinkingState label="正在检索知识库…" />,
};

/* ── thinking-reasoning ── */
const thinkingReasoning = {
  basic: () => (
    <DemoFrame>
      <ThinkingReasoning label="已思考" durationLabel="5 秒" defaultOpen>
        <p>先确认用户意图，再拆解成可执行步骤，最后汇总关键风险点。</p>
      </ThinkingReasoning>
    </DemoFrame>
  ),
  collapsed: () => (
    <DemoFrame>
      <ThinkingReasoning label="已思考" durationLabel="12 秒" defaultOpen={false}>
        <p>折叠态只展示摘要耗时。</p>
      </ThinkingReasoning>
    </DemoFrame>
  ),
  "tool-timeline": () => (
    <DemoFrame>
      <ThinkingReasoning label="工具调用" durationLabel="3 秒" defaultOpen>
        <ol className="list-decimal space-y-1 pl-4 text-[13px] text-ab-subtle">
          <li>search_docs — 命中 4 条</li>
          <li>read_file — auth.ts</li>
          <li>run_tests — 通过</li>
        </ol>
      </ThinkingReasoning>
    </DemoFrame>
  ),
};

/* ── orbs ── */
const orbs = {
  basic: () => <Orbs />,
  variants: () => (
    <div className="flex flex-wrap items-center gap-4">
      {(["dots", "ring", "bars", "orbit", "pulse"] as const).map((v) => (
        <div key={v} className="flex flex-col items-center gap-2">
          <Orb variant={v} />
          <span className="text-[11px] text-ab-subtle">{v}</span>
        </div>
      ))}
    </div>
  ),
  single: () => <Orb variant="radar" />,
};

/* ── audio-waves ── */
function AudioWavesLoadingDemo() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col items-center gap-4">
      <AudioWaves active={active} />
      <label className="flex items-center gap-2 text-[13px] text-ab-subtle">
        播放中
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />
      </label>
    </div>
  );
}

const audioWaves = {
  basic: () => <AudioWaves active />,
  muted: () => <AudioWaves active={false} />,
  compact: () => (
    <AudioWaves
      active
      heights={[16, 22, 28, 20, 18, 26, 30, 22, 16, 24, 28, 20]}
    />
  ),
  toggle: () => <AudioWavesLoadingDemo />,
};

/* ── image-generation ── */
const imageGeneration = {
  basic: () => <ImageGeneration />,
  custom: () => <ImageGeneration label="超分处理中…" sizeLabel="2048 × 2048" />,
};

/* ── agent-runs ── */
const agentRuns = {
  basic: () => (
    <DemoFrame>
      <AgentRuns
        steps={[
          { label: "制定计划", status: "done" },
          { label: "编辑文件", status: "running" },
          { label: "运行测试", status: "pending" },
        ]}
      />
    </DemoFrame>
  ),
  done: () => (
    <DemoFrame>
      <AgentRuns
        steps={[
          { label: "检索上下文", status: "done" },
          { label: "生成补丁", status: "done" },
          { label: "提交变更", status: "done" },
        ]}
      />
    </DemoFrame>
  ),
  loading: () => (
    <DemoFrame>
      <AgentRuns
        steps={[
          { label: "连接工具", status: "running" },
          { label: "等待授权", status: "pending" },
        ]}
      />
    </DemoFrame>
  ),
};

/* ── text-response ── */
const textResponse = {
  basic: () => (
    <DemoFrame className="text-left">
      <TextResponse />
    </DemoFrame>
  ),
  custom: () => (
    <DemoFrame className="text-left">
      <TextResponse>
        你可以用 <code>Bubble</code> 展示对话，再用 <code>Sender</code> 收集输入。
      </TextResponse>
    </DemoFrame>
  ),
};

/* ── streaming-text ── */
const streamingText = {
  basic: () => (
    <DemoFrame className="text-left">
      <StreamingText showCursor>正在生成回答，请稍候</StreamingText>
    </DemoFrame>
  ),
  "no-cursor": () => (
    <DemoFrame className="text-left">
      <StreamingText showCursor={false}>流式输出已完成。</StreamingText>
    </DemoFrame>
  ),
};

/* ── code-block ── */
const SAMPLE_CODE = `export function greet(name: string) {
  return \`Hello, \${name}\`;
}`;

const codeBlock = {
  basic: () => (
    <DemoFrame>
      <CodeBlock language="typescript" code={SAMPLE_CODE} />
    </DemoFrame>
  ),
  python: () => (
    <DemoFrame>
      <CodeBlock language="python" code={"def greet(name):\n    return f'Hello, {name}'"} />
    </DemoFrame>
  ),
  bash: () => (
    <DemoFrame>
      <CodeBlock language="bash" code={"pnpm add @aui/react\npnpm add @aui/vue"} />
    </DemoFrame>
  ),
};

/* ── inline-citations ── */
const inlineCitations = {
  basic: () => (
    <DemoFrame className="text-left">
      <InlineCitations
        sources={[
          { id: 1, label: "RFC 7519" },
          { id: 2, label: "OWASP JWT Cheat Sheet" },
        ]}
      >
        JWT 校验前应显式声明算法白名单
        <CitationMark index={1} />，并拒绝 none 算法
        <CitationMark index={2} />。
      </InlineCitations>
    </DemoFrame>
  ),
};

/* ── task-list ── */
const taskList = {
  basic: () => (
    <DemoFrame>
      <TaskList
        title="待办"
        items={[
          { label: "定位问题", status: "done" },
          { label: "编写修复", status: "running" },
          { label: "补充测试", status: "pending" },
        ]}
      />
    </DemoFrame>
  ),
  checklist: () => (
    <DemoFrame>
      <TaskList
        title="发布清单"
        items={[
          { label: "更新 changelog", status: "done" },
          { label: "构建产物", status: "done" },
          { label: "推送标签", status: "pending" },
        ]}
      />
    </DemoFrame>
  ),
};

/* ── data-table ── */
const dataTable = {
  basic: () => (
    <DemoFrame>
      <DataTable
        columns={["模型", "延迟", "价格"]}
        rows={[
          ["Flash", "180ms", "$"],
          ["Pro", "420ms", "$$"],
          ["Max", "890ms", "$$$"],
        ]}
      />
    </DemoFrame>
  ),
};

/* ── message-actions ── */
const messageActions = {
  basic: () => (
    <DemoFrame className="w-full max-w-[520px]">
      <MessageActions
        meta={[
          { label: "30s" },
          { label: "2:59" },
        ]}
        onAction={(id) => console.log(id)}
      />
    </DemoFrame>
  ),
  custom: () => (
    <DemoFrame className="w-full max-w-[520px]">
      <MessageActions
        actions={[
          { id: "copy", label: "复制" },
          { id: "retry", label: "重试" },
          { id: "edit", label: "编辑" },
        ]}
        meta={[{ label: "12s" }]}
      />
    </DemoFrame>
  ),
  pill: () => (
    <DemoFrame>
      <MessageActions variant="pill" onAction={(id) => console.log(id)} />
    </DemoFrame>
  ),
};

/* ── reasoning-effort ── */
const reasoningEffort = {
  basic: () => <ReasoningEffort defaultValue="medium" />,
  low: () => <ReasoningEffort defaultValue="low" />,
  high: () => <ReasoningEffort defaultValue="high" />,
};

/* ── secure-input ── */
function SecureInputRevealDemo() {
  const [value, setValue] = useState("sk-demo-secret-key");
  return (
    <DemoFrame>
      <SecureInput value={value} onChange={setValue} />
    </DemoFrame>
  );
}

const secureInput = {
  basic: () => (
    <DemoFrame>
      <SecureInput defaultValue="sk-••••••••••••" />
    </DemoFrame>
  ),
  empty: () => (
    <DemoFrame>
      <SecureInput placeholder="粘贴 API Key" />
    </DemoFrame>
  ),
  controlled: () => <SecureInputRevealDemo />,
};

/* ── voice-chat ── */
function VoiceChatToggleDemo() {
  const [listening, setListening] = useState(true);
  return (
    <div className="flex flex-col items-center gap-4">
      <VoiceChat listening={listening} onListeningChange={setListening} />
      <label className="flex items-center gap-2 text-[13px] text-ab-subtle">
        聆听中
        <input
          type="checkbox"
          checked={listening}
          onChange={(e) => setListening(e.target.checked)}
        />
      </label>
    </div>
  );
}

const voiceChat = {
  basic: () => <VoiceChat defaultListening />,
  idle: () => <VoiceChat defaultListening={false} />,
  toggle: () => <VoiceChatToggleDemo />,
};

/* ── ai-bot-avatar ── */
const aiBotAvatar = {
  basic: () => <BotAvatars />,
  single: () => <BotAvatar glyph="✦" />,
  variants: () => (
    <div className="flex flex-wrap gap-3">
      {["✦", "◎", "△", "◇", "✶"].map((g) => (
        <BotAvatar key={g} glyph={g} />
      ))}
    </div>
  ),
};

/* ── ai-agent-input ── */
function SenderLoadingDemo() {
  const [loading, setLoading] = useState(true);
  return (
    <DemoFrame className="max-w-[720px]">
      <Sender loading={loading} onCancel={() => setLoading(false)} />
      <label className="mt-4 flex items-center gap-2 text-[13px] text-ab-subtle">
        生成中
        <input
          type="checkbox"
          checked={loading}
          onChange={(e) => setLoading(e.target.checked)}
        />
      </label>
    </DemoFrame>
  );
}

const aiAgentInput = {
  basic: () => (
    <DemoFrame className="max-w-[720px]">
      <Sender />
    </DemoFrame>
  ),
  compact: () => (
    <DemoFrame className="max-w-[520px]">
      <Sender compact />
    </DemoFrame>
  ),
  loading: () => <SenderLoadingDemo />,
};

/* ── input-cabin-pro ── */
/* 审批菜单向上展开，演示区预留顶部空间 */
function CabinDemoFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`aui-docs-cabin-demo flex w-full max-w-[760px] min-h-[360px] items-end pb-2 pt-40 ${className}`}
    >
      {children}
    </div>
  );
}

const inputCabinPro = {
  basic: () => (
    <CabinDemoFrame>
      <InputCabinPro
        defaultValue="/review 请审查这段实现"
        defaultAttachments={[{ id: "f1", name: "Composer.tsx", kind: "file" }]}
        defaultSkill="review"
      />
    </CabinDemoFrame>
  ),
  compact: () => (
    <CabinDemoFrame className="max-w-[640px]">
      <InputCabinPro compact defaultValue="继续完善这个方案" />
    </CabinDemoFrame>
  ),
  recording: () => (
    <CabinDemoFrame>
      <InputCabinPro defaultRecording />
    </CabinDemoFrame>
  ),
  running: () => (
    <CabinDemoFrame>
      <InputCabinPro defaultLoading defaultValue="正在根据工作区文件生成方案…" />
    </CabinDemoFrame>
  ),
};

/* ── approval-card ── */
const approvalCard = {
  basic: () => (
    <DemoFrame>
      <ApprovalCard
        title="允许写入 auth.ts？"
        description="智能体请求修改身份校验相关文件。"
        onApprove={() => {}}
        onReject={() => {}}
      />
    </DemoFrame>
  ),
  danger: () => (
    <DemoFrame>
      <ApprovalCard
        title="允许执行 rm -rf dist？"
        description="此操作不可撤销，请确认工作区状态。"
        onApprove={() => {}}
        onReject={() => {}}
      />
    </DemoFrame>
  ),
};

/* ── context-meter ── */
const contextMeter = {
  basic: () => <ContextMeter value={68} usedLabel="136k" totalLabel="200k tokens" />,
  low: () => <ContextMeter value={18} usedLabel="36k" totalLabel="200k tokens" />,
  high: () => <ContextMeter value={92} usedLabel="184k" totalLabel="200k tokens" />,
};

/* ── welcome ── */
const welcome = {
  basic: () => (
    <DemoFrame>
      <Welcome
        icon="✦"
        title="你好，我是 AUI 助手"
        description="可以从下方提示开始，或直接输入你想做的事。"
      />
    </DemoFrame>
  ),
  extra: () => (
    <DemoFrame>
      <Welcome
        icon="◇"
        title="开始一段新对话"
        description="选择场景，或直接描述你的目标。"
        extra={
          <button
            type="button"
            style={{
              fontSize: 13,
              padding: "6px 12px",
              borderRadius: 8,
              border: "1px solid #e6e8ec",
              background: "#fff",
            }}
          >
            查看能力
          </button>
        }
      />
    </DemoFrame>
  ),
  compact: () => (
    <DemoFrame>
      <Welcome
        variant="compact"
        icon="○"
        title="有什么可以帮你？"
        description="试试下方提示词，或直接提问。"
      />
    </DemoFrame>
  ),
};

/* ── prompts ── */
const prompts = {
  basic: () => (
    <DemoFrame>
      <Prompts title="试试这些" onItemClick={() => {}} />
    </DemoFrame>
  ),
  list: () => (
    <DemoFrame className="max-w-[360px]">
      <Prompts
        layout="list"
        items={[
          { key: "1", label: "总结这段文档", description: "提炼要点与待办", icon: "✦" },
          { key: "2", label: "生成测试用例", description: "覆盖边界与异常", icon: "◇" },
        ]}
      />
    </DemoFrame>
  ),
  wrap: () => (
    <DemoFrame>
      <Prompts
        layout="wrap"
        items={[
          { key: "a", label: "写周报", icon: "✧" },
          { key: "b", label: "解释概念", icon: "○" },
          { key: "c", label: "找 bug", icon: "◇" },
        ]}
      />
    </DemoFrame>
  ),
  "with-welcome": () => (
    <DemoFrame>
      <div className="flex flex-col gap-5">
        <Welcome icon="✦" title="你好" description="选一个提示开始。" />
        <Prompts
          layout="wrap"
          items={[
            { key: "1", label: "拆解任务" },
            { key: "2", label: "审查代码" },
          ]}
        />
      </div>
    </DemoFrame>
  ),
};

/* ── conversations ── */
function ConversationsControlledDemo() {
  const [active, setActive] = useState("c2");
  return <Conversations activeKey={active} onActiveChange={setActive} />;
}

const conversations = {
  basic: () => (
    <DemoFrame className="max-w-[320px]">
      <Conversations defaultActiveKey="c1" onActiveChange={() => {}} />
    </DemoFrame>
  ),
  controlled: () => (
    <DemoFrame className="max-w-[320px]">
      <ConversationsControlledDemo />
    </DemoFrame>
  ),
  grouped: () => (
    <DemoFrame className="max-w-[320px]">
      <Conversations
        items={[
          {
            key: "a",
            label: "当前项目",
            description: "组件目录细化",
            timestamp: "刚刚",
            unread: true,
          },
          {
            key: "b",
            label: "旧方案备份",
            description: "已归档讨论",
            timestamp: "上月",
            group: "归档",
          },
        ]}
      />
    </DemoFrame>
  ),
};

/* ── aui-provider ── */
const auiProvider = {
  basic: () => (
    <DemoFrame>
      <AuiProvider>
        <Welcome title="默认主题" description="comfortable 密度。" />
      </AuiProvider>
    </DemoFrame>
  ),
  theme: () => (
    <DemoFrame>
      <AuiProvider density="compact" theme={{ accent: "#0f766e", accentSoft: "#ecfdf5" }}>
        <Welcome title="青绿主题" description="compact 密度。" />
      </AuiProvider>
    </DemoFrame>
  ),
};

/* ── chat-layout ── */
const chatLayout = {
  basic: () => (
    <DemoFrame className="max-w-none w-full">
      <ChatLayout style={{ height: 420 }} sidebar={<Conversations />}>
        <ChatPanel
          header="产品需求澄清"
          footer={<span className="text-xs text-[#a1a1a1]">输入区</span>}
        >
          <Bubble content="先把布局壳接上。" avatar={<span>AI</span>} />
        </ChatPanel>
      </ChatLayout>
    </DemoFrame>
  ),
  "sidebar-end": () => (
    <DemoFrame className="max-w-none w-full">
      <ChatLayout
        style={{ height: 360 }}
        sidebarPlacement="end"
        sidebar={<Conversations />}
      >
        <ChatPanel header="主区在左">内容</ChatPanel>
      </ChatLayout>
    </DemoFrame>
  ),
  width: () => (
    <DemoFrame className="max-w-none w-full">
      <ChatLayout style={{ height: 360 }} sidebarWidth={200} sidebar={<Conversations />}>
        <ChatPanel header="窄侧栏">内容</ChatPanel>
      </ChatLayout>
    </DemoFrame>
  ),
};

/* ── chat-panel ── */
const chatPanel = {
  basic: () => (
    <DemoFrame className="max-w-none w-full">
      <ChatPanel
        style={{ height: 420, border: "1px solid var(--aui-border)", borderRadius: 12 }}
        header="全屏对话"
        footer={<InputCabinPro compact coworkerLabel={null} />}
      >
        <Bubble content="底部输入会固定，消息区可滚动。" avatar={<span>AI</span>} />
      </ChatPanel>
    </DemoFrame>
  ),
  empty: () => (
    <DemoFrame className="max-w-none w-full">
      <ChatPanel
        style={{ height: 420, border: "1px solid var(--aui-border)", borderRadius: 12 }}
        header="新对话"
        isEmpty
        empty={
          <>
            <Welcome />
            <Prompts layout="wrap" />
          </>
        }
        footer={<InputCabinPro compact coworkerLabel={null} />}
      />
    </DemoFrame>
  ),
  "with-list": () => (
    <DemoFrame className="max-w-none w-full">
      <ChatPanel
        style={{ height: 420, border: "1px solid var(--aui-border)", borderRadius: 12 }}
        header="会话"
        footer={<InputCabinPro compact coworkerLabel={null} />}
      >
        <Bubble.List
          style={{ height: "100%" }}
          roles={{
            ai: { placement: "start", avatar: <span>AI</span> },
            user: { placement: "end", avatar: <span>U</span> },
          }}
          items={[
            { key: "u1", role: "user", content: "帮我搭聊天页" },
            { key: "a1", role: "ai", content: "用 ChatLayout + ChatPanel 即可。" },
          ]}
        />
      </ChatPanel>
    </DemoFrame>
  ),
};

/* ── assistant-drawer ── */
function AssistantDrawerControlledDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div
      className="relative h-[360px] overflow-hidden rounded-xl border border-dashed border-[#e6e8ec]"
    >
      <button type="button" className="m-4 text-sm" onClick={() => setOpen(true)}>
        打开助手
      </button>
      <AssistantDrawer
        open={open}
        onClose={() => setOpen(false)}
        mask={false}
        style={{ position: "absolute" }}
        title="助手"
      >
        <Bubble content="你好" avatar={<span>AI</span>} />
      </AssistantDrawer>
    </div>
  );
}

const assistantDrawer = {
  basic: () => (
    <DemoFrame className="max-w-none w-full">
      <div className="relative h-[420px] overflow-hidden rounded-xl border border-dashed border-[#e6e8ec]">
        <div className="p-4 text-[13px] text-[#a1a1a1]">工作台内容…</div>
        <AssistantDrawer
          open
          mask={false}
          style={{ position: "absolute" }}
          title="AUI 助手"
          description="边看内容边对话"
          footer={<InputCabinPro compact coworkerLabel={null} />}
        >
          <Bubble content="指出这段实现的风险点。" avatar={<span>AI</span>} />
        </AssistantDrawer>
      </div>
    </DemoFrame>
  ),
  controlled: () => (
    <DemoFrame className="max-w-none w-full">
      <AssistantDrawerControlledDemo />
    </DemoFrame>
  ),
  start: () => (
    <DemoFrame className="max-w-none w-full">
      <div className="relative h-[360px] overflow-hidden rounded-xl border border-dashed border-[#e6e8ec]">
        <AssistantDrawer
          open
          mask={false}
          placement="start"
          style={{ position: "absolute" }}
          title="左侧助手"
        >
          <Bubble content="从左侧滑出。" avatar={<span>AI</span>} />
        </AssistantDrawer>
      </div>
    </DemoFrame>
  ),
};

export const COMPONENT_GUIDE_DEMOS: Record<string, Record<string, ComponentType>> = {
  "thinking-state": thinkingState,
  "thinking-reasoning": thinkingReasoning,
  orbs,
  "audio-waves": audioWaves,
  "image-generation": imageGeneration,
  "agent-runs": agentRuns,
  "text-response": textResponse,
  "streaming-text": streamingText,
  "code-block": codeBlock,
  "inline-citations": inlineCitations,
  "task-list": taskList,
  "data-table": dataTable,
  "message-actions": messageActions,
  "reasoning-effort": reasoningEffort,
  "secure-input": secureInput,
  "voice-chat": voiceChat,
  "ai-bot-avatar": aiBotAvatar,
  "ai-agent-input": aiAgentInput,
  "input-cabin-pro": inputCabinPro,
  "approval-card": approvalCard,
  "context-meter": contextMeter,
  welcome,
  prompts,
  conversations,
  "aui-provider": auiProvider,
  "chat-layout": chatLayout,
  "chat-panel": chatPanel,
  "assistant-drawer": assistantDrawer,
  bubble: BUBBLE_DEMO_MAP,
};
