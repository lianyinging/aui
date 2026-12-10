import type { ReactNode } from "react";
import "../styles/tokens.css";
import "./inline-citations.css";

export type CitationSource = { id: string | number; label: string };

export type InlineCitationsProps = {
  className?: string;
  children?: ReactNode;
  sources?: CitationSource[];
};

export function CitationMark({ index }: { index: number | string }) {
  return <sup className="aui-citations__sup">[{index}]</sup>;
}

export function InlineCitations({
  className = "",
  children,
  sources = [
    { id: 1, label: "Anthropic — 工具调用" },
    { id: 2, label: "OpenAI — 引用标注" },
  ],
}: InlineCitationsProps) {
  const body =
    children ?? (
      <>
        智能体应在工具运行时流式输出局部界面
        <CitationMark index={1} />
        ，并把引用紧挨对应论断
        <CitationMark index={2} />。
      </>
    );

  return (
    <div className={["aui-citations", className].filter(Boolean).join(" ")}>
      <p className="aui-citations__body">{body}</p>
      <div className="aui-citations__footer">
        {sources.map((s) => (
          <div key={s.id}>
            {s.id}. {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
