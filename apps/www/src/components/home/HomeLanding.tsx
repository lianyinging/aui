"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bubble,
  ThinkingReasoning,
  ThinkingState,
  MessageActions,
  ApprovalCard,
  AgentRuns,
  TaskList,
  InputCabinPro,
  Welcome,
  Prompts,
} from "@aui/react";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";
import { SolutionChain } from "./SolutionChain";
import "./home.css";

const SCENARIOS = [
  {
    id: "standalone",
    label: "全屏对话",
    hint: "页面就是聊天窗，适合独立智能体产品",
  },
  {
    id: "assistant",
    label: "侧边助手",
    hint: "一边看内容一边对话，适合工作台",
  },
  {
    id: "embedded",
    label: "嵌入指令",
    hint: "主界面操作为主，按需唤起 AI",
  },
] as const;

const SHOWCASE = [
  {
    title: "对话气泡",
    tag: "会话容器",
    href: "/components/bubble",
    node: (
      <div className="flex w-full flex-col gap-2">
        <Bubble content="先把唤醒到反馈串起来，再慢慢补细节。" avatar={<span>AI</span>} />
        <Bubble content="那我先看 Bubble 和输入仓" placement="end" avatar={<span>U</span>} />
      </div>
    ),
  },
  {
    title: "欢迎与提示",
    tag: "唤醒",
    href: "/components/welcome",
    node: (
      <div className="flex w-full flex-col gap-3">
        <Welcome
          variant="compact"
          icon="✦"
          title="你好，我是 AUI 助手"
          description="选一个提示开始，或直接输入。"
        />
        <Prompts
          layout="wrap"
          items={[
            { key: "1", label: "拆解任务" },
            { key: "2", label: "审查代码" },
          ]}
        />
      </div>
    ),
  },
  {
    title: "思考过程",
    tag: "确认",
    href: "/components/thinking-reasoning",
    node: (
      <ThinkingReasoning label="已思考" durationLabel="4 秒" defaultOpen>
        <p className="text-[13px] text-ab-subtle">拆解意图 → 检索组件 → 生成可运行示例。</p>
      </ThinkingReasoning>
    ),
  },
  {
    title: "智能体运行",
    tag: "确认",
    href: "/components/agent-runs",
    node: (
      <AgentRuns
        steps={[
          { label: "解析需求", status: "done" },
          { label: "组装界面", status: "running" },
          { label: "输出代码", status: "pending" },
        ]}
      />
    ),
  },
  {
    title: "审批卡片",
    tag: "确认",
    href: "/components/approval-card",
    node: (
      <ApprovalCard
        title="允许写入 Bubble.tsx？"
        description="智能体请求更新对话气泡组件。"
        onApprove={() => {}}
        onReject={() => {}}
      />
    ),
  },
  {
    title: "待办列表",
    tag: "反馈",
    href: "/components/task-list",
    node: (
      <TaskList
        title="本次任务"
        items={[
          { label: "设计首页结构", status: "done" },
          { label: "接入真实组件演示", status: "running" },
          { label: "补充文档页", status: "pending" },
        ]}
      />
    ),
  },
] as const;

function ScenarioCabin({
  compact,
  placeholder,
  defaultValue,
}: {
  compact?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="aui-home-scenario__cabin">
      <InputCabinPro
        compact={compact}
        coworkerLabel={compact ? null : "工作台同事"}
        placeholder={placeholder}
        defaultValue={defaultValue}
        defaultAttachments={
          compact
            ? undefined
            : [{ id: "demo-file", name: "Composer.tsx", kind: "file" }]
        }
        defaultSkill={compact ? null : "review"}
        defaultMode={compact ? "discuss" : "interactive"}
        defaultModel="通义千问"
        disclaimer={null}
      />
    </div>
  );
}

function ScenarioPreview({ id }: { id: (typeof SCENARIOS)[number]["id"] }) {
  if (id === "embedded") {
    return (
      <div className="aui-home-scenario aui-home-scenario--embedded">
        <div className="aui-home-scenario__canvas">
          <div className="aui-home-scenario__canvas-bar">
            <span>方案文档 · Draft</span>
            <ThinkingState label="待命" />
          </div>
          <div className="aui-home-scenario__canvas-body">
            <div className="aui-home-scenario__fake-line aui-home-scenario__fake-line--lg" />
            <div className="aui-home-scenario__fake-line" />
            <div className="aui-home-scenario__fake-line aui-home-scenario__fake-line--md" />
            <div className="aui-home-scenario__embed-card">
              <ApprovalCard
                title="允许运行构建？"
                description="嵌入场景里，AI 动作先落在主内容上，再二次确认。"
                onApprove={() => {}}
                onReject={() => {}}
              />
            </div>
          </div>
        </div>
        <ScenarioCabin
          compact
          placeholder="输入 / 或 @ 唤起指令…"
          defaultValue="帮我继续完善这个方案"
        />
      </div>
    );
  }

  if (id === "assistant") {
    return (
      <div className="aui-home-scenario aui-home-scenario--assistant">
        <aside className="aui-home-scenario__workbench" aria-hidden>
          <div className="aui-home-scenario__workbench-title">工作台内容</div>
          <div className="aui-home-scenario__fake-line aui-home-scenario__fake-line--lg" />
          <div className="aui-home-scenario__fake-line" />
          <div className="aui-home-scenario__fake-line aui-home-scenario__fake-line--md" />
          <div className="aui-home-scenario__fake-grid">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="aui-home-scenario__fake-line" />
          <div className="aui-home-scenario__fake-line aui-home-scenario__fake-line--sm" />
        </aside>
        <div className="aui-home-scenario__rail">
          <div className="aui-home-scenario__rail-head">
            <div>
              <div className="aui-home-scenario__title">AUI 助手</div>
              <div className="aui-home-scenario__sub">边看内容边对话</div>
            </div>
            <ThinkingState label="在线" />
          </div>
          <div className="aui-home-scenario__chips">
            {["输入仓怎么接？", "流式回复"].map((q) => (
              <button key={q} type="button" className="aui-home-scenario__chip">
                {q}
              </button>
            ))}
          </div>
          <div className="aui-home-scenario__messages">
            <Bubble
              content="把附件、技能和模型选择都收进输入仓，侧栏会更干净。"
              avatar={<span>AI</span>}
            />
          </div>
          <ScenarioCabin
            compact
            placeholder="继续追问…"
            defaultValue="请指出这段实现的风险点"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="aui-home-scenario aui-home-scenario--standalone">
      <div className="aui-home-scenario__rail-head">
        <div>
          <div className="aui-home-scenario__title">全屏对话</div>
          <div className="aui-home-scenario__sub">消息流 + 底部输入仓</div>
        </div>
        <ThinkingState label="就绪" />
      </div>
      <div className="aui-home-scenario__messages aui-home-scenario__messages--grow">
        <Bubble.List
          style={{ height: "100%" }}
          roles={{
            ai: { placement: "start", avatar: <span>AI</span> },
            user: { placement: "end", avatar: <span>U</span> },
          }}
          items={[
            { key: "s1", role: "system", content: "今天 · 全屏对话" },
            { key: "u1", role: "user", content: "帮我搭一个智能体聊天页。" },
            {
              key: "a1",
              role: "ai",
              content: "用 Bubble.List 排消息，底部接 InputCabinPro，过程态用 ThinkingReasoning。",
              footer: (
                <MessageActions
                  meta={[
                    { label: "4s" },
                    { label: "2:59" },
                  ]}
                />
              ),
            },
          ]}
        />
      </div>
      <ScenarioCabin
        compact
        placeholder="发送一条消息…"
        defaultValue="再补上欢迎态和审批卡"
      />
    </div>
  );
}

export function HomeLanding() {
  const [scenario, setScenario] = useState<(typeof SCENARIOS)[number]["id"]>("assistant");

  return (
    <div className="aui-home-page">
      {/* Hero — Ant Design X Vue style */}
      <section className="aui-home-hero">
        <div className="aui-home-hero__grid" aria-hidden />
        <div className="aui-home-hero__aurora" aria-hidden />
        <div className="aui-home-hero__aurora aui-home-hero__aurora--right" aria-hidden />
        <div className="relative mx-auto grid min-h-[min(760px,88vh)] max-w-[1200px] items-center gap-10 px-6 pt-36 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-40 lg:pb-28">
          <div className="relative z-10 max-w-[620px]">
            <h1 className="aui-home-title-group">
              <span className="aui-home-brand aui-home-brand-shine" aria-label="Agent Design AUI">
                <span className="aui-home-brand-prefix">Agent Design</span>
                <span className="aui-home-brand-mark">
                  <span className="aui-home-brand-letter" style={{ animationDelay: "0.05s" }}>
                    A
                  </span>
                  <span className="aui-home-brand-letter" style={{ animationDelay: "0.14s" }}>
                    U
                  </span>
                  <span className="aui-home-brand-letter" style={{ animationDelay: "0.23s" }}>
                    I
                  </span>
                  <span className="aui-home-brand-spark" aria-hidden />
                </span>
              </span>
              <span className="aui-home-rise aui-home-rise-delay-1 aui-home-headline">
                为 AI Chat 而生的组件
              </span>
            </h1>
            <p className="aui-home-rise aui-home-rise-delay-2 aui-home-sub">
              开源免费，React / Vue 双端。沿着 RICH，从唤醒到反馈，装上就能开始拼装。
            </p>
            <div className="aui-home-rise aui-home-rise-delay-3 mt-9 flex flex-wrap gap-3">
              <Link href="/components" className="aui-home-cta-primary">
                浏览组件
              </Link>
              <Link href="/components/installation" className="aui-home-cta-secondary">
                安装接入
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex justify-center lg:justify-end">
            <HeroVisual />
          </div>
        </div>
      </section>

      <Reveal
        as={Link}
        href="/components/getting-started"
        className="aui-home-rich-banner aui-home-reveal--copy block"
        variant="fade"
      >
        <h2>WIMP 定义了图形界面，RICH 则试图定义 AI 界面</h2>
        <p>
          当会话与图形操作开始融合，设计者首先要看清四件事：角色是否可信、意图是否被听懂、对话如何推进、界面如何承载执行与反馈。
        </p>
      </Reveal>

      {/* Capability cards */}
      <section className="aui-home-section aui-home-section--muted">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <Reveal className="aui-home-reveal--copy max-w-[720px]" variant="rise">
            <div className="aui-home-label">RICH 四要素</div>
            <h2 className="aui-home-h2">先看清设计该关注什么</h2>
            <p className="aui-home-p">
              RICH 把 AI 界面拆成 Role、Intention、Conversation、Hybrid
              UI。AUI 不另起一套说法，而是把这些关注点落成可安装的组件。
            </p>
          </Reveal>
          <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" variant="scale" stagger>
            {[
              { k: "R", name: "Role 角色", zh: "智能体以何种身份出现，互动是否符合预期" },
              { k: "I", name: "Intention 意图", zh: "听懂模糊诉求，协助拆解并推动执行" },
              { k: "C", name: "Conversation 会话", zh: "用对话逐步对焦，把指令嵌进过程" },
              { k: "H", name: "Hybrid UI 混合界面", zh: "会话与图形操作融合，承载执行与结果" },
            ].map((item) => (
              <div key={item.k} className="aui-home-card px-5 py-6">
                <div className="font-[family-name:var(--font-sora)] text-[28px] font-semibold tracking-[-0.04em] text-white">
                  {item.k}
                </div>
                <div className="mt-2 text-[14px] font-medium text-white/90">{item.name}</div>
                <div className="mt-1 text-[13px] leading-relaxed text-white/45">{item.zh}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <SolutionChain />

      {/* Try scenarios */}
      <section id="scenarios" className="aui-home-section aui-home-section--muted scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <Reveal className="aui-home-reveal--copy max-w-[720px]" variant="rise">
            <div className="aui-home-label">Hybrid UI</div>
            <h2 className="aui-home-h2">三种常见页面骨架</h2>
            <p className="aui-home-p">
              混合界面并不只有一种形态。同一套 RICH 组件，可以落成全屏对话、侧边助手，或嵌在主流程旁的指令入口。
            </p>
          </Reveal>

          <Reveal className="aui-home-scenario-shell mt-10" variant="slide">
            <div className="aui-home-scenario-tabs">
              {SCENARIOS.map((item) => {
                const active = scenario === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScenario(item.id)}
                    className={`aui-home-tab ${active ? "is-active" : ""}`}
                  >
                    <div className="text-[14px] font-semibold">{item.label}</div>
                    <div
                      className={`mt-1 text-[12px] leading-snug ${
                        active ? "text-white/75" : "text-white/45"
                      }`}
                    >
                      {item.hint}
                    </div>
                  </button>
                );
              })}
              <div className="aui-home-scenario-soon">移动端骨架 · 后续补充</div>
            </div>

            <div className="aui-home-panel aui-home-scenario-panel">
              <div className="aui-home-scenario-panel__meta">
                <div className="text-[13px] text-white/45">
                  底部统一接入{" "}
                  <span className="font-medium text-white/80">InputCabinPro</span>
                </div>
                <Link
                  href="/components/input-cabin-pro"
                  className="text-[12px] font-medium text-[#69b1ff] hover:underline"
                >
                  组件文档
                </Link>
              </div>
              <div className="aui-home-demo-stage aui-home-scenario-stage">
                <ScenarioPreview key={scenario} id={scenario} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Component showcase */}
      <section className="aui-home-section">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4" variant="rise">
            <div className="aui-home-reveal__copy max-w-[640px]">
              <div className="aui-home-label">组件速览</div>
              <h2 className="aui-home-h2">先摸一遍高频节点</h2>
              <p className="aui-home-p">
                从唤醒到反馈，气泡、思考、运行步骤、审批与待办，都是 RICH 协作链路上最常落地的积木。
              </p>
            </div>
            <Link
              href="/components"
              className="inline-flex rounded-full bg-[#1677ff] px-4 py-2 text-sm font-medium text-white hover:bg-[#4096ff]"
            >
              打开组件总览
            </Link>
          </Reveal>

          <Reveal className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3" variant="scale" stagger>
            {SHOWCASE.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="aui-home-card group flex flex-col overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                  <div className="text-[14px] font-semibold text-white">{item.title}</div>
                  <span className="text-[11px] text-white/40">{item.tag}</span>
                </div>
                <div className="aui-home-demo-stage flex min-h-[180px] flex-1 items-center justify-center rounded-none p-5">
                  <div className="pointer-events-none w-full max-w-[320px] scale-[0.92]">
                    {item.node}
                  </div>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="aui-home-cta-band text-white">
        <Reveal
          className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center md:py-20"
          variant="scale"
        >
          <div>
            <h2 className="font-[family-name:var(--font-sora)] text-[clamp(28px,4vw,40px)] font-semibold tracking-[-0.03em]">
              装上包，先跑通一轮 RICH 协作
            </h2>
            <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-white/65">
              npm i @aui/react 或 @aui/vue，引入样式后即可接入 Bubble、InputCabinPro
              与思考组件，把唤醒到反馈串起来。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/components/installation"
              className="inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0b0d12]"
            >
              安装说明
            </Link>
            <Link
              href="/components/bubble"
              className="inline-flex rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
            >
              从 Bubble 开始
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
