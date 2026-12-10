"use client";

import {
  useMemo,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import "../styles/tokens.css";
import "./sender.css";

const DEFAULT_TOPICS = ["人工智能", "产品设计", "开源生态", "远程协作"];

export type SenderSubmitPayload = {
  topic: string;
  wordCount: string;
  draft: string;
  deepSearch: boolean;
  message: string;
};

export type SenderProps = {
  className?: string;
  /** Compact preview layout */
  compact?: boolean;
  /** Skill chip label; set null/false to hide */
  skillLabel?: string | null;
  /** Topic slot options */
  topics?: string[];
  /** Controlled deep-search switch */
  deepSearch?: boolean;
  defaultDeepSearch?: boolean;
  onDeepSearchChange?: (value: boolean) => void;
  /** Controlled loading / stop state */
  loading?: boolean;
  defaultLoading?: boolean;
  onCancel?: () => void;
  /** Enable speech button */
  allowSpeech?: boolean;
  recording?: boolean;
  onRecordingChange?: (recording: boolean) => void;
  placeholder?: string;
  onSubmit?: (payload: SenderSubmitPayload) => void;
};

export function Sender({
  className = "",
  compact = false,
  skillLabel = "写作助手",
  topics = DEFAULT_TOPICS,
  deepSearch: deepSearchProp,
  defaultDeepSearch = true,
  onDeepSearchChange,
  loading: loadingProp,
  defaultLoading = false,
  onCancel,
  allowSpeech = true,
  recording: recordingProp,
  onRecordingChange,
  placeholder = "补充更多要求（可选）…",
  onSubmit,
}: SenderProps) {
  const [skillOpen, setSkillOpen] = useState(Boolean(skillLabel));
  const [topic, setTopic] = useState("");
  const [topicMenu, setTopicMenu] = useState(false);
  const [wordCount, setWordCount] = useState("800");
  const [draft, setDraft] = useState("");
  const [deepSearchUncontrolled, setDeepSearchUncontrolled] =
    useState(defaultDeepSearch);
  const [loadingUncontrolled, setLoadingUncontrolled] = useState(defaultLoading);
  const [recordingUncontrolled, setRecordingUncontrolled] = useState(false);

  const deepSearch = deepSearchProp ?? deepSearchUncontrolled;
  const loading = loadingProp ?? loadingUncontrolled;
  const recording = recordingProp ?? recordingUncontrolled;

  const setDeepSearch = (value: boolean) => {
    onDeepSearchChange?.(value);
    if (deepSearchProp === undefined) setDeepSearchUncontrolled(value);
  };

  const setRecording = (value: boolean) => {
    onRecordingChange?.(value);
    if (recordingProp === undefined) setRecordingUncontrolled(value);
  };

  const canSend = useMemo(() => {
    if (loading) return true;
    return Boolean(topic.trim() || wordCount.trim() || draft.trim());
  }, [topic, wordCount, draft, loading]);

  const buildPayload = (): SenderSubmitPayload => {
    const parts = [
      skillOpen && skillLabel ? `【${skillLabel}】` : "",
      `请帮我写一篇关于${topic || "（主题）"}的文章。要求是${wordCount || "（字数）"}字。`,
      draft.trim(),
    ].filter(Boolean);
    return {
      topic,
      wordCount,
      draft,
      deepSearch,
      message: parts.join("\n"),
    };
  };

  const handleSend = () => {
    if (loading) {
      onCancel?.();
      if (loadingProp === undefined) setLoadingUncontrolled(false);
      return;
    }
    if (!canSend) return;
    onSubmit?.(buildPayload());
    if (loadingProp === undefined) {
      setLoadingUncontrolled(true);
      window.setTimeout(() => setLoadingUncontrolled(false), 1600);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={["aui-sender", className].filter(Boolean).join(" ")}
      onClick={() => topicMenu && setTopicMenu(false)}
    >
      <div
        className={[
          "aui-sender__body",
          compact ? "aui-sender__body--compact" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div
          className={[
            "aui-sender__content",
            compact ? "aui-sender__content--compact" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {skillOpen && skillLabel && (
            <span className="aui-sender__skill">
              {skillLabel}
              <button
                type="button"
                aria-label="关闭技能"
                className="aui-sender__skill-close"
                onClick={(e) => {
                  e.stopPropagation();
                  setSkillOpen(false);
                }}
              >
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </span>
          )}
          <span>请帮我写一篇关于</span>{" "}
          <span className="aui-sender__slot-wrap">
            <button
              type="button"
              className={[
                "aui-sender__slot",
                topic ? "" : "aui-sender__slot--empty",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={(e) => {
                e.stopPropagation();
                setTopicMenu((v) => !v);
              }}
            >
              <span className="aui-sender__slot-label">{topic || "请输入主题"}</span>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden>
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            {topicMenu && (
              <div className="aui-sender__menu">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="aui-sender__menu-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      setTopic(item);
                      setTopicMenu(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </span>{" "}
          <span>的文章。要求是</span>{" "}
          <input
            value={wordCount}
            onChange={(e) =>
              setWordCount(e.target.value.replace(/[^\d]/g, "").slice(0, 5))
            }
            placeholder="字数"
            className="aui-sender__count"
            aria-label="字数"
          />{" "}
          <span>字。</span>
          {!compact && (
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={placeholder}
              rows={2}
              className="aui-sender__textarea"
              onKeyDown={onKeyDown}
            />
          )}
        </div>
      </div>

      <div
        className={[
          "aui-sender__footer",
          compact ? "aui-sender__footer--compact" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="aui-sender__tools">
          <IconBtn label="添加附件">
            <PaperclipIcon />
          </IconBtn>
          <ToggleChip
            active={deepSearch}
            onClick={() => setDeepSearch(!deepSearch)}
            label={deepSearch ? "深度搜索：开启" : "深度搜索：关闭"}
          >
            <RobotIcon />
            {!compact && (
              <span>
                深度搜索：
                <span style={{ display: "inline-flex", width: 28, justifyContent: "center" }}>
                  {deepSearch ? "开启" : "关闭"}
                </span>
              </span>
            )}
            {compact && <span>深度</span>}
          </ToggleChip>
          <ToggleChip label="功能应用">
            <AppsIcon />
            {!compact && <span>功能应用</span>}
          </ToggleChip>
          <ToggleChip label="文件引用">
            <FileIcon />
            {!compact && <span>文件引用</span>}
          </ToggleChip>
        </div>

        <div className="aui-sender__actions">
          {allowSpeech && (
            <IconBtn
              label={recording ? "停止语音" : "语音输入"}
              active={recording}
              onClick={() => setRecording(!recording)}
            >
              <MicIcon />
            </IconBtn>
          )}
          <button
            type="button"
            aria-label={loading ? "停止生成" : "发送"}
            disabled={!canSend && !loading}
            onClick={handleSend}
            className={[
              "aui-sender__send",
              loading || canSend ? "aui-sender__send--ready" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {loading ? <span className="aui-sender__stop" /> : <SendIcon />}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleChip({
  children,
  active,
  onClick,
  label,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={[
        "aui-sender__chip",
        active ? "aui-sender__chip--active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

function IconBtn({
  children,
  label,
  active,
  onClick,
}: {
  children: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={[
        "aui-sender__icon-btn",
        active ? "aui-sender__icon-btn--active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

function PaperclipIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 12.5V8.2a5.2 5.2 0 0 0-10.4 0v9.1a3.4 3.4 0 0 0 6.8 0V9.4" strokeLinecap="round" />
    </svg>
  );
}

function RobotIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="5" y="8" width="14" height="10" rx="2" />
      <path d="M12 8V5M9 13h.01M15 13h.01M9 17h6" strokeLinecap="round" />
    </svg>
  );
}

function AppsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="currentColor">
      <rect x="4" y="4" width="6" height="6" rx="1.2" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" />
      <rect x="14" y="14" width="6" height="6" rx="1.2" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 3.5h6l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-8.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z" />
      <path d="M13 3.5V8h4.5" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="currentColor">
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="aui-sender__icon" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
