import type { ReactNode } from "react";
import "../styles/tokens.css";
import "./text-response.css";

export type TextResponseProps = {
  className?: string;
  children?: ReactNode;
};

const DEFAULT = (
  <>
    中间件通过 <code>jwt.verify</code> 校验 JWT。在接受客户端令牌前，请先加上算法白名单。
  </>
);

export function TextResponse({
  className = "",
  children = DEFAULT,
}: TextResponseProps) {
  return (
    <p className={["aui-text-response", className].filter(Boolean).join(" ")}>
      {children}
    </p>
  );
}
