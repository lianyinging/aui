"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { Reveal } from "./Reveal";

const CHAIN: {
  id: string;
  step: string;
  label: string;
  title: ReactNode;
  desc: string;
  components: string[];
  href: string;
  cta: string;
  icon: ReactNode;
  tone: string;
  from: "left" | "right";
}[] = [
  {
    id: "wakeup",
    step: "01",
    label: "唤醒",
    from: "left",
    title: (
      <>
        先让角色
        <span
          className="aui-home-chain__grad"
          style={{ backgroundImage: "linear-gradient(120deg, #67e8f9 10%, #818cf8 90%)" }}
        >
          被看见
        </span>
      </>
    ),
    desc: "欢迎态、提示词与 AI 标识建立第一印象。用户一进页，就知道这是谁、能帮什么。",
    components: ["Welcome", "Prompts", "AIBotAvatar"],
    href: "/components/welcome",
    cta: "查看唤醒组件",
    tone: "cyan",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <circle cx="20" cy="20" r="15" fill="url(#aui-appear)" opacity="0.25" />
        <path
          d="M20 8l2.4 7.4H30l-6 4.4 2.3 7.2L20 22.6l-6.3 4.4 2.3-7.2-6-4.4h7.6z"
          fill="url(#aui-appear)"
        />
        <defs>
          <linearGradient id="aui-appear" x1="8" y1="8" x2="32" y2="32">
            <stop stopColor="#67e8f9" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "express",
    step: "02",
    label: "表达",
    from: "right",
    title: (
      <>
        把意图
        <span
          className="aui-home-chain__grad"
          style={{ backgroundImage: "linear-gradient(120deg, #34d399 10%, #22d3ee 90%)" }}
        >
          说清楚
        </span>
      </>
    ),
    desc: "用户输入与发送，是意图进入系统的入口。输入仓把附件、技能、审批模式和模型选择收进同一舱体。",
    components: ["InputCabinPro", "Sender", "SecureInput"],
    href: "/components/input-cabin-pro",
    cta: "查看表达组件",
    tone: "emerald",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <rect x="7" y="12" width="26" height="16" rx="8" fill="url(#aui-input)" opacity="0.22" />
        <rect
          x="7"
          y="12"
          width="26"
          height="16"
          rx="8"
          stroke="url(#aui-input)"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="14" cy="20" r="2" fill="#34d399" />
        <path d="M19 20h10" stroke="url(#aui-input)" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="aui-input" x1="7" y1="12" x2="33" y2="28">
            <stop stopColor="#34d399" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "confirm",
    step: "03",
    label: "确认",
    from: "left",
    title: (
      <>
        生成过程
        <span
          className="aui-home-chain__grad"
          style={{ backgroundImage: "linear-gradient(120deg, #c084fc 10%, #60a5fa 90%)" }}
        >
          摊开给用户
        </span>
      </>
    ),
    desc: "思考块、运行步骤与审批卡，把黑盒拆开。用户可以看见过程，也能在关键动作前确认或拒绝。",
    components: ["ThinkingReasoning", "AgentRuns", "ApprovalCard"],
    href: "/components/thinking-reasoning",
    cta: "查看确认组件",
    tone: "violet",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <path
          d="M12 28V16a8 8 0 0 1 16 0v12"
          stroke="url(#aui-process)"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M10 28h20" stroke="url(#aui-process)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20" cy="15" r="3" fill="url(#aui-process)" />
        <defs>
          <linearGradient id="aui-process" x1="10" y1="8" x2="30" y2="30">
            <stop stopColor="#c084fc" />
            <stop offset="1" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "feedback",
    step: "04",
    label: "反馈",
    from: "right",
    title: (
      <>
        结果要
        <span
          className="aui-home-chain__grad"
          style={{ backgroundImage: "linear-gradient(120deg, #fbbf24 10%, #fb7185 90%)" }}
        >
          可读、可用、可继续
        </span>
      </>
    ),
    desc: "气泡、会话列表与消息操作，让回答能读、能切换、能接着协作，而不是停在一次生成。",
    components: ["Bubble", "Conversations", "MessageActions"],
    href: "/components/bubble",
    cta: "查看反馈组件",
    tone: "amber",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <path
          d="M10 14h14a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6H18l-5 4v-4h-3a4 4 0 0 1-4-4v-4a6 6 0 0 1 6-6z"
          fill="url(#aui-result)"
          opacity="0.9"
        />
        <defs>
          <linearGradient id="aui-result" x1="8" y1="12" x2="30" y2="30">
            <stop stopColor="#fbbf24" />
            <stop offset="1" stopColor="#fb7185" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export function SolutionChain() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-fly]")];

    const reveal = (el: Element) => el.classList.add("in");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          items.forEach((el, i) => {
            window.setTimeout(() => reveal(el), i * 90);
          });
          io.disconnect();
          break;
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );

    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="aui-home-sheet" id="solutions">
      <div className="aui-home-sheet__inner">
        <div className="aui-home-block">
          <Reveal className="aui-home-reveal--copy" variant="rise">
            <div className="aui-home-block__eyebrow">HYBRID UI</div>
            <h2>混合界面的四段落地</h2>
            <p className="aui-home-block__lead">
              唤醒、表达、确认、反馈——这是 RICH 在混合界面上的拼装顺序。每一段都能单独拆进页面，也能串成完整协作链。
            </p>
          </Reveal>

          <div className="aui-home-grid4" aria-label="RICH 混合界面四段">
            {CHAIN.map((item, index) => (
              <article
                key={item.id}
                className={`aui-home-grid4__card aui-home-grid4__card--${item.from} aui-home-chain__item--${item.tone}`}
                data-fly
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="aui-home-u__card-head">
                  <div className="aui-home-chain__icon">
                    <span className="aui-home-chain__icon-glow" aria-hidden />
                    {item.icon}
                  </div>
                  <div className="aui-home-chain__label">
                    <span>{item.step}</span>
                    {item.label}
                  </div>
                </div>
                <div className="aui-home-chain__title">{item.title}</div>
                <p>{item.desc}</p>
                <div className="aui-home-chain__tags">
                  {item.components.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
                <Link href={item.href} className="aui-home-chain__pill">
                  {item.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
