"use client";

import type { ReactNode } from "react";
import {
  ThinkingState,
  ThinkingReasoning,
  Orbs,
  AudioWaves,
  ImageGeneration,
  AgentRuns,
  TextResponse,
  StreamingText,
  CodeBlock,
  InlineCitations,
  TaskList,
  DataTable,
  MessageActions,
  ReasoningEffort,
  SecureInput,
  VoiceChat,
  BotAvatars,
  Sender,
  InputCabinPro,
  ApprovalCard,
  ContextMeter,
  Bubble,
  Welcome,
  Prompts,
  Conversations,
  AuiProvider,
  ChatLayout,
  ChatPanel,
  AssistantDrawer,
} from "@aui/react";

type PreviewSize = "sm" | "lg";

function Stage({
  children,
  className = "",
  size = "sm",
}: {
  children: ReactNode;
  className?: string;
  size?: PreviewSize;
}) {
  const sizeClass =
    size === "lg"
      ? "min-h-[320px] max-w-[760px]"
      : "min-h-[160px] max-w-[340px]";
  return (
    <div className={`flex w-full items-center justify-center px-1 ${sizeClass} ${className}`}>
      {children}
    </div>
  );
}

function Frame({
  size,
  children,
  className = "",
}: {
  size: PreviewSize;
  children: ReactNode;
  className?: string;
}) {
  const width = size === "lg" ? "w-full max-w-[680px]" : "w-full max-w-[300px]";
  return <div className={`${width} ${className}`}>{children}</div>;
}

export function ThinkingStatePreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <ThinkingState />
    </Stage>
  );
}

export function ThinkingReasoningPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <ThinkingReasoning />
      </Frame>
    </Stage>
  );
}

export function OrbsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <div className={size === "lg" ? "scale-110" : undefined}>
        <Orbs />
      </div>
    </Stage>
  );
}

export function AudioWavesPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <AudioWaves />
    </Stage>
  );
}

export function ImageProcessingPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <ImageGeneration />
    </Stage>
  );
}

export function AgentRunsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <AgentRuns />
      </Frame>
    </Stage>
  );
}

export function TextResponsePreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size} className="text-left">
        <TextResponse />
      </Frame>
    </Stage>
  );
}

export function StreamingTextPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size} className="text-left">
        <StreamingText />
      </Frame>
    </Stage>
  );
}

export function CodeBlockPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <CodeBlock />
      </Frame>
    </Stage>
  );
}

export function InlineCitationsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size} className="text-left">
        <InlineCitations />
      </Frame>
    </Stage>
  );
}

export function TaskListPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <TaskList />
      </Frame>
    </Stage>
  );
}

export function DataTablePreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <DataTable />
      </Frame>
    </Stage>
  );
}

export function MessageActionsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <div style={{ width: "100%", maxWidth: 360, padding: "0 8px" }}>
        <MessageActions
          meta={[
            { label: "30s" },
            { label: "2:59" },
          ]}
        />
      </div>
    </Stage>
  );
}

export function ReasoningEffortPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <ReasoningEffort />
      </Frame>
    </Stage>
  );
}

export function SecureInputPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <SecureInput defaultValue="sk-••••••••••••" />
      </Frame>
    </Stage>
  );
}

export function VoiceChatPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <VoiceChat />
    </Stage>
  );
}

export function AiBotAvatarPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <BotAvatars />
    </Stage>
  );
}

export function AiAgentInputPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size} className={size === "lg" ? "max-w-[720px]" : "max-w-[360px]"}>
      <Sender compact={size === "sm"} />
    </Stage>
  );
}

export function InputCabinProPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size} className={size === "lg" ? "max-w-[760px]" : "max-w-[380px]"}>
      <InputCabinPro compact={size === "sm"} disclaimer={null} />
    </Stage>
  );
}

export function ApprovalCardPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <ApprovalCard />
      </Frame>
    </Stage>
  );
}

export function ContextMeterPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <ContextMeter />
      </Frame>
    </Stage>
  );
}

export function BubblePreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <div className="flex w-full flex-col gap-2">
          <Bubble
            content={size === "lg" ? "你好，我是助手。" : "你好"}
            avatar={<span>AI</span>}
            variant="filled"
          />
          <Bubble
            content={size === "lg" ? "帮我写一段介绍。" : "介绍一下"}
            placement="end"
            avatar={<span>U</span>}
          />
        </div>
      </Frame>
    </Stage>
  );
}

export function WelcomePreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <Welcome
          variant={size === "sm" ? "compact" : "default"}
          icon="✦"
          title={size === "lg" ? "你好，我是 AUI 助手" : "你好"}
          description={size === "lg" ? "可以从提示开始，或直接输入。" : "选一个提示开始"}
        />
      </Frame>
    </Stage>
  );
}

export function PromptsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <Prompts
          layout={size === "sm" ? "wrap" : "grid"}
          items={
            size === "sm"
              ? [
                  { key: "1", label: "拆解任务", icon: "✦" },
                  { key: "2", label: "审查代码", icon: "◇" },
                ]
              : undefined
          }
        />
      </Frame>
    </Stage>
  );
}

export function ConversationsPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <Conversations
          title={size === "lg" ? "会话" : undefined}
          defaultActiveKey="c1"
          items={
            size === "sm"
              ? [
                  {
                    key: "c1",
                    label: "产品需求",
                    description: "RICH 落地",
                    timestamp: "刚刚",
                    unread: 2,
                  },
                  {
                    key: "c2",
                    label: "代码审查",
                    description: "JWT 风险",
                    timestamp: "昨天",
                  },
                ]
              : undefined
          }
        />
      </Frame>
    </Stage>
  );
}

export function AuiProviderPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <AuiProvider density="compact">
          <Welcome
            variant="compact"
            icon="✦"
            title="主题已就绪"
            description={size === "lg" ? "AuiProvider 注入 token" : "密度 compact"}
          />
        </AuiProvider>
      </Frame>
    </Stage>
  );
}

export function ChatLayoutPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size} className={size === "lg" ? "max-w-[680px]" : undefined}>
        <ChatLayout
          style={{ height: size === "lg" ? 280 : 180 }}
          sidebarWidth={size === "sm" ? 110 : 160}
          sidebar={
            <Conversations
              title={undefined}
              items={[
                { key: "c1", label: "会话 A", description: "进行中" },
                { key: "c2", label: "会话 B", description: "昨天" },
              ]}
            />
          }
        >
          <ChatPanel header={size === "lg" ? "主对话" : "对话"}>
            <Bubble content={size === "lg" ? "布局壳已接好。" : "你好"} avatar={<span>AI</span>} />
          </ChatPanel>
        </ChatLayout>
      </Frame>
    </Stage>
  );
}

export function ChatPanelPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <ChatPanel
          style={{ height: size === "lg" ? 260 : 170 }}
          header="对话主区"
          footer={<span className="text-[11px] text-[#a1a1a1]">输入固定在底部</span>}
        >
          <Bubble content="消息可滚动" avatar={<span>AI</span>} />
        </ChatPanel>
      </Frame>
    </Stage>
  );
}

export function AssistantDrawerPreview({ size = "sm" }: { size?: PreviewSize }) {
  return (
    <Stage size={size}>
      <Frame size={size}>
        <div
          className="relative overflow-hidden rounded-xl border border-dashed border-[#e6e8ec]"
          style={{ height: size === "lg" ? 260 : 170 }}
        >
          <div className="p-3 text-[11px] text-[#a1a1a1]">工作台</div>
          <AssistantDrawer
            open
            mask={false}
            width={size === "sm" ? 150 : 220}
            style={{ position: "absolute" }}
            title="助手"
          >
            <Bubble content="侧栏对话" avatar={<span>AI</span>} />
          </AssistantDrawer>
        </div>
      </Frame>
    </Stage>
  );
}

export function PreviewBySlug({ slug, size = "sm" }: { slug: string; size?: PreviewSize }) {
  switch (slug) {
    case "thinking-state":
      return <ThinkingStatePreview size={size} />;
    case "thinking-reasoning":
      return <ThinkingReasoningPreview size={size} />;
    case "orbs":
      return <OrbsPreview size={size} />;
    case "audio-waves":
      return <AudioWavesPreview size={size} />;
    case "image-generation":
      return <ImageProcessingPreview size={size} />;
    case "agent-runs":
      return <AgentRunsPreview size={size} />;
    case "text-response":
      return <TextResponsePreview size={size} />;
    case "streaming-text":
      return <StreamingTextPreview size={size} />;
    case "code-block":
      return <CodeBlockPreview size={size} />;
    case "inline-citations":
      return <InlineCitationsPreview size={size} />;
    case "task-list":
      return <TaskListPreview size={size} />;
    case "data-table":
      return <DataTablePreview size={size} />;
    case "message-actions":
      return <MessageActionsPreview size={size} />;
    case "reasoning-effort":
      return <ReasoningEffortPreview size={size} />;
    case "secure-input":
      return <SecureInputPreview size={size} />;
    case "voice-chat":
      return <VoiceChatPreview size={size} />;
    case "ai-bot-avatar":
      return <AiBotAvatarPreview size={size} />;
    case "ai-agent-input":
      return <AiAgentInputPreview size={size} />;
    case "input-cabin-pro":
      return <InputCabinProPreview size={size} />;
    case "approval-card":
      return <ApprovalCardPreview size={size} />;
    case "context-meter":
      return <ContextMeterPreview size={size} />;
    case "bubble":
      return <BubblePreview size={size} />;
    case "welcome":
      return <WelcomePreview size={size} />;
    case "prompts":
      return <PromptsPreview size={size} />;
    case "conversations":
      return <ConversationsPreview size={size} />;
    case "aui-provider":
      return <AuiProviderPreview size={size} />;
    case "chat-layout":
      return <ChatLayoutPreview size={size} />;
    case "chat-panel":
      return <ChatPanelPreview size={size} />;
    case "assistant-drawer":
      return <AssistantDrawerPreview size={size} />;
    default:
      return (
        <Stage size={size}>
          <span className="text-sm text-ab-subtle">预览</span>
        </Stage>
      );
  }
}
