"use client";

import { useState } from "react";
import "../styles/tokens.css";
import "./code-block.css";

export type CodeBlockProps = {
  className?: string;
  language?: string;
  code?: string;
  copyLabel?: string;
  copiedLabel?: string;
};

const DEFAULT_CODE = `const token = await jwt.verify(
  value,
  secret,
  { algorithms: ["HS256"] }
);`;

export function CodeBlock({
  className = "",
  language = "typescript",
  code = DEFAULT_CODE,
  copyLabel = "复制",
  copiedLabel = "已复制",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={["aui-code-block", className].filter(Boolean).join(" ")}>
      <div className="aui-code-block__header">
        <span>{language}</span>
        <button type="button" className="aui-code-block__copy" onClick={onCopy}>
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className="aui-code-block__pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
