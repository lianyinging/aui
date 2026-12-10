"use client";

import "../styles/tokens.css";
import "./approval-card.css";

export type ApprovalCardProps = {
  className?: string;
  title?: string;
  description?: string;
  approveLabel?: string;
  rejectLabel?: string;
  onApprove?: () => void;
  onReject?: () => void;
};

export function ApprovalCard({
  className = "",
  title = "允许写入 auth.ts？",
  description = "智能体希望修改 JWT 校验相关路径。",
  approveLabel = "批准",
  rejectLabel = "拒绝",
  onApprove,
  onReject,
}: ApprovalCardProps) {
  return (
    <div className={["aui-approval-card", className].filter(Boolean).join(" ")}>
      <div className="aui-approval-card__title">{title}</div>
      <p className="aui-approval-card__desc">{description}</p>
      <div className="aui-approval-card__actions">
        <button
          type="button"
          className="aui-approval-card__btn aui-approval-card__btn--approve"
          onClick={onApprove}
        >
          {approveLabel}
        </button>
        <button
          type="button"
          className="aui-approval-card__btn aui-approval-card__btn--reject"
          onClick={onReject}
        >
          {rejectLabel}
        </button>
      </div>
    </div>
  );
}
