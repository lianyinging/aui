"use client";

import { useState } from "react";
import "../styles/tokens.css";
import "./voice-chat.css";

export type VoiceChatProps = {
  className?: string;
  listening?: boolean;
  defaultListening?: boolean;
  onListeningChange?: (listening: boolean) => void;
  listeningLabel?: string;
  idleLabel?: string;
};

export function VoiceChat({
  className = "",
  listening,
  defaultListening = true,
  onListeningChange,
  listeningLabel = "正在聆听…",
  idleLabel = "点击开始语音",
}: VoiceChatProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultListening);
  const active = listening ?? uncontrolled;

  const toggle = () => {
    const next = !active;
    onListeningChange?.(next);
    if (listening === undefined) setUncontrolled(next);
  };

  return (
    <div className={["aui-voice-chat", className].filter(Boolean).join(" ")}>
      <button
        type="button"
        className={[
          "aui-voice-chat__btn",
          active ? "" : "aui-voice-chat__btn--idle",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-pressed={active}
        aria-label={active ? listeningLabel : idleLabel}
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden>
          <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
        </svg>
        <span className="aui-voice-chat__ring" />
      </button>
      <span className="aui-voice-chat__label">{active ? listeningLabel : idleLabel}</span>
    </div>
  );
}
