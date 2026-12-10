import "../styles/tokens.css";
import "./agent-runs.css";

export type AgentRunStep = {
  label: string;
  status: "done" | "running" | "pending";
};

export type AgentRunsProps = {
  className?: string;
  steps?: AgentRunStep[];
};

const DEFAULT_STEPS: AgentRunStep[] = [
  { label: "制定计划", status: "done" },
  { label: "搜索代码库", status: "done" },
  { label: "编辑 auth.ts", status: "running" },
  { label: "运行测试", status: "pending" },
];

export function AgentRuns({
  className = "",
  steps = DEFAULT_STEPS,
}: AgentRunsProps) {
  return (
    <div className={["aui-agent-runs", className].filter(Boolean).join(" ")}>
      {steps.map((s) => (
        <div
          key={s.label}
          className={[
            "aui-agent-runs__row",
            s.status === "pending" ? "aui-agent-runs__row--pending" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <span
            className={[
              "aui-agent-runs__dot",
              s.status === "done" ? "aui-agent-runs__dot--done" : "",
              s.status === "running" ? "aui-agent-runs__dot--running" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {s.status === "done" ? "✓" : s.status === "running" ? "·" : ""}
          </span>
          <span>{s.label}</span>
          {s.status === "running" && (
            <span className="aui-agent-runs__running">进行中</span>
          )}
        </div>
      ))}
    </div>
  );
}
