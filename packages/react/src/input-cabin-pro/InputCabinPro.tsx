"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import "../styles/tokens.css";
import "./input-cabin-pro.css";
import {
  InlineCabinDraft,
  type InlineCabinDraftHandle,
} from "./InlineCabinDraft";

export type InputCabinMode =
  | "discuss"
  | "interactive"
  | "auto-approve"
  | "bypass-approvals";

export type InputCabinAttachment = {
  id: string;
  name: string;
  kind?: "file" | "image" | "pdf";
};

export type InputCabinSkill = {
  name: string;
  description?: string;
  scope?: string;
};

export type InputCabinFileOption = {
  name: string;
  path: string;
  dir?: boolean;
};

export type InputCabinSubmitPayload = {
  message: string;
  attachments: InputCabinAttachment[];
  mode: InputCabinMode;
  model: string;
  skill: string | null;
};

export type InputCabinProProps = {
  className?: string;
  compact?: boolean;
  placeholder?: string;
  disclaimer?: string | null;
  /** Controlled draft text */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  attachments?: InputCabinAttachment[];
  defaultAttachments?: InputCabinAttachment[];
  onAttachmentsChange?: (items: InputCabinAttachment[]) => void;
  mode?: InputCabinMode;
  defaultMode?: InputCabinMode;
  onModeChange?: (mode: InputCabinMode) => void;
  modes?: Array<{ value: InputCabinMode; label: string }>;
  model?: string;
  defaultModel?: string;
  models?: string[];
  onModelChange?: (model: string) => void;
  coworkerLabel?: string | null;
  skill?: string | null;
  defaultSkill?: string | null;
  skills?: InputCabinSkill[];
  onSkillChange?: (skill: string | null) => void;
  files?: InputCabinFileOption[];
  allowSpeech?: boolean;
  recording?: boolean;
  defaultRecording?: boolean;
  onRecordingChange?: (recording: boolean) => void;
  loading?: boolean;
  defaultLoading?: boolean;
  onCancel?: () => void;
  disabled?: boolean;
  onSubmit?: (payload: InputCabinSubmitPayload) => void;
  onAttachClick?: () => void;
};

const DEFAULT_MODES: Array<{ value: InputCabinMode; label: string }> = [
  { value: "discuss", label: "仅讨论" },
  { value: "interactive", label: "询问审批" },
  { value: "auto-approve", label: "自动审批" },
  { value: "bypass-approvals", label: "跳过审批" },
];

const DEFAULT_MODELS = ["通义千问", "豆包", "DeepSeek", "文心一言"];

const DEFAULT_SKILLS: InputCabinSkill[] = [
  { name: "summarize", description: "总结当前上下文", scope: "会话" },
  { name: "review", description: "审查代码改动", scope: "工作区" },
  { name: "plan", description: "拆解实施计划", scope: "会话" },
];

const DEFAULT_FILES: InputCabinFileOption[] = [
  { name: "Composer.tsx", path: "surfaces/gui/src/components/Composer.tsx" },
  { name: "styles.css", path: "surfaces/gui/src/styles.css" },
  { name: "docs", path: "docs", dir: true },
];

export function InputCabinPro({
  className = "",
  compact = false,
  placeholder = "今天帮你做些什么？输入 / 调用技能，@ 选择文件…",
  disclaimer = "AI 可能出错，重要信息请核实。",
  value,
  defaultValue = "",
  onChange,
  attachments: attachmentsProp,
  defaultAttachments = [],
  onAttachmentsChange,
  mode: modeProp,
  defaultMode = "interactive",
  onModeChange,
  modes = DEFAULT_MODES,
  model: modelProp,
  defaultModel = DEFAULT_MODELS[0]!,
  models = DEFAULT_MODELS,
  onModelChange,
  coworkerLabel = "工作台同事",
  skill: skillProp,
  defaultSkill = null,
  skills = DEFAULT_SKILLS,
  onSkillChange,
  files = DEFAULT_FILES,
  allowSpeech = true,
  recording: recordingProp,
  defaultRecording = false,
  onRecordingChange,
  loading: loadingProp,
  defaultLoading = false,
  onCancel,
  disabled = false,
  onSubmit,
  onAttachClick,
}: InputCabinProProps) {
  const [textUncontrolled, setTextUncontrolled] = useState(defaultValue);
  const [attachmentsUncontrolled, setAttachmentsUncontrolled] =
    useState(defaultAttachments);
  const [modeUncontrolled, setModeUncontrolled] = useState(defaultMode);
  const [modelUncontrolled, setModelUncontrolled] = useState(defaultModel);
  const [skillUncontrolled, setSkillUncontrolled] = useState(defaultSkill);
  const [loadingUncontrolled, setLoadingUncontrolled] = useState(defaultLoading);
  const [recordingUncontrolled, setRecordingUncontrolled] =
    useState(defaultRecording);
  const [modeOpen, setModeOpen] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [slashQuery, setSlashQuery] = useState<string | null>(null);
  const [slashIndex, setSlashIndex] = useState(0);
  const [atQuery, setAtQuery] = useState<string | null>(null);
  const [atIndex, setAtIndex] = useState(0);
  const [levels, setLevels] = useState<number[]>(() => Array(14).fill(0.2));
  const [recordingSec, setRecordingSec] = useState(0);
  const [caret, setCaret] = useState(0);
  const draftRef = useRef<InlineCabinDraftHandle | null>(null);

  const text = value ?? textUncontrolled;
  const attachments = attachmentsProp ?? attachmentsUncontrolled;
  const mode = modeProp ?? modeUncontrolled;
  const model = modelProp ?? modelUncontrolled;
  const skill = skillProp ?? skillUncontrolled;
  const loading = loadingProp ?? loadingUncontrolled;
  const recording = recordingProp ?? recordingUncontrolled;

  const setText = (next: string) => {
    onChange?.(next);
    if (value === undefined) setTextUncontrolled(next);
  };

  const setAttachments = (next: InputCabinAttachment[]) => {
    onAttachmentsChange?.(next);
    if (attachmentsProp === undefined) setAttachmentsUncontrolled(next);
  };

  const setMode = (next: InputCabinMode) => {
    onModeChange?.(next);
    if (modeProp === undefined) setModeUncontrolled(next);
  };

  const setModel = (next: string) => {
    onModelChange?.(next);
    if (modelProp === undefined) setModelUncontrolled(next);
  };

  const setSkill = (next: string | null) => {
    onSkillChange?.(next);
    if (skillProp === undefined) setSkillUncontrolled(next);
  };

  const setRecording = (next: boolean) => {
    onRecordingChange?.(next);
    if (recordingProp === undefined) setRecordingUncontrolled(next);
  };

  const slashMatches = useMemo(() => {
    if (slashQuery === null) return [];
    const q = slashQuery.toLowerCase();
    return skills.filter((s) => s.name.toLowerCase().includes(q));
  }, [skills, slashQuery]);

  const atMatches = useMemo(() => {
    if (atQuery === null) return [];
    const q = atQuery.toLowerCase();
    return files.filter(
      (f) =>
        f.name.toLowerCase().includes(q) || f.path.toLowerCase().includes(q),
    );
  }, [files, atQuery]);

  const hasContent =
    text.trim().length > 0 || attachments.length > 0 || Boolean(skill);
  const canSend = hasContent && !disabled && !recording;

  useEffect(() => {
    if (!recording) {
      setRecordingSec(0);
      setLevels(Array(14).fill(0.2));
      return;
    }
    const tick = window.setInterval(() => {
      setRecordingSec((s) => s + 1);
      setLevels((prev) => {
        const next = prev.slice(1);
        next.push(0.15 + Math.random() * 0.85);
        return next;
      });
    }, 100);
    return () => window.clearInterval(tick);
  }, [recording]);

  const closeMenus = () => {
    setModeOpen(false);
    setModelOpen(false);
    setAttachOpen(false);
  };

  // WorkBench: `/` menu only while the draft is a bare "/query" (no whitespace).
  // Picking a skill inserts "/name " inline — the slash text IS the skill state.
  const prefixIntact =
    skill !== null && (text === `/${skill}` || text.startsWith(`/${skill} `));

  const syncTriggers = (next: string, offset: number) => {
    const bareSlash =
      !prefixIntact && next.startsWith("/") && !/\s/.test(next.slice(1));
    const before = next.slice(0, offset);
    const at = before.match(/(?:^|\s)@([^\s]*)$/);
    if (bareSlash) {
      setSlashQuery(next.slice(1).toLowerCase());
      setSlashIndex(0);
      setAtQuery(null);
    } else if (at) {
      setAtQuery(at[1] ?? "");
      setAtIndex(0);
      setSlashQuery(null);
    } else {
      setSlashQuery(null);
      setAtQuery(null);
    }
  };

  useEffect(() => {
    if (skill && !prefixIntact) setSkill(null);
  }, [skill, prefixIntact]);

  const applyText = (next: string, offset?: number) => {
    const pos = offset ?? next.length;
    setText(next);
    setCaret(pos);
    requestAnimationFrame(() => {
      draftRef.current?.focus();
      draftRef.current?.setCaretOffset(pos);
    });
    syncTriggers(next, pos);
  };

  const pickSkill = (s: InputCabinSkill) => {
    const next = `/${s.name} `;
    setSkill(s.name);
    applyText(next, next.length);
    setSlashQuery(null);
  };

  const pickFile = (f: InputCabinFileOption) => {
    const offset = draftRef.current?.getCaretOffset() ?? caret;
    const before = text.slice(0, offset);
    const after = text.slice(offset);
    const replaced = before.replace(/(?:^|\s)@[^\s]*$/, (m) =>
      m.startsWith(" ") ? " " : "",
    );
    const id = `file:${f.path}`;
    if (!attachments.some((a) => a.id === id)) {
      setAttachments([
        ...attachments,
        { id, name: f.name, kind: "file" },
      ]);
    }
    // WorkBench: trailing space after chip so the caret has a real landing.
    const spacer = after.startsWith(" ") || after.startsWith("\n") ? "" : " ";
    applyText(`${replaced}${spacer}${after}`.replace(/^\s+/, ""), replaced.length + spacer.length);
    setAtQuery(null);
  };
  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter((a) => a.id !== id));
  };

  const handleSend = () => {
    if (loading) {
      onCancel?.();
      if (loadingProp === undefined) setLoadingUncontrolled(false);
      return;
    }
    if (!canSend) return;
    onSubmit?.({
      message: text.trim(),
      attachments,
      mode,
      model,
      skill,
    });
    if (loadingProp === undefined) {
      setLoadingUncontrolled(true);
      window.setTimeout(() => setLoadingUncontrolled(false), 1600);
    }
    setText("");
    setAttachments([]);
    setSkill(null);
    setSlashQuery(null);
    setAtQuery(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (slashQuery !== null && slashMatches.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSlashIndex((i) => (i + 1) % slashMatches.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSlashIndex((i) => (i - 1 + slashMatches.length) % slashMatches.length);
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        pickSkill(slashMatches[slashIndex]!);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setSlashQuery(null);
        return;
      }
    }

    if (atQuery !== null && atMatches.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setAtIndex((i) => (i + 1) % atMatches.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setAtIndex((i) => (i - 1 + atMatches.length) % atMatches.length);
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        pickFile(atMatches[atIndex]!);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setAtQuery(null);
        return;
      }
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const modeMeta = modes.find((m) => m.value === mode) ?? modes[0]!;
  const modeTone =
    mode === "bypass-approvals"
      ? "bypass"
      : mode === "auto-approve"
        ? "auto"
        : mode === "discuss"
          ? "discuss"
          : "ask";

  const recordingTime = `${String(Math.floor(recordingSec / 60)).padStart(2, "0")}:${String(
    recordingSec % 60,
  ).padStart(2, "0")}`;

  return (
    <div
      className={["aui-cabin-wrap", className].filter(Boolean).join(" ")}
      onClick={closeMenus}
    >
      <div
        className={[
          "aui-cabin",
          dragging ? "aui-cabin--dragging" : "",
          compact ? "aui-cabin--compact" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const dropped = Array.from(e.dataTransfer.files || []).slice(0, 4);
          if (!dropped.length) return;
          setAttachments([
            ...attachments,
            ...dropped.map((f, i) => ({
              id: `drop:${f.name}:${Date.now()}:${i}`,
              name: f.name,
              kind: f.type.startsWith("image/")
                ? ("image" as const)
                : f.type === "application/pdf"
                  ? ("pdf" as const)
                  : ("file" as const),
            })),
          ]);
        }}
      >
        {/* "/" and "@" menus float above the cabin (latest WorkBench). */}
        {slashQuery !== null && (
          <div className="aui-cabin__popup" role="listbox" aria-label="技能">
            {slashMatches.length === 0 ? (
              <div className="aui-cabin__empty">没有匹配的技能</div>
            ) : (
              slashMatches.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  role="option"
                  aria-selected={i === slashIndex}
                  className={[
                    "aui-cabin__at-row",
                    i === slashIndex ? "is-active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setSlashIndex(i)}
                  onClick={(e) => {
                    e.stopPropagation();
                    pickSkill(s);
                  }}
                >
                  <span className="aui-cabin__at-name aui-cabin__at-name--accent">
                    /{s.name}
                  </span>
                  <span className="aui-cabin__at-path" title={s.description}>
                    {s.description}
                  </span>
                  {s.scope && (
                    <span className="aui-cabin__at-scope">{s.scope}</span>
                  )}
                </button>
              ))
            )}
          </div>
        )}

        {atQuery !== null && (
          <div className="aui-cabin__popup" role="listbox" aria-label="文件">
            {atMatches.length === 0 ? (
              <div className="aui-cabin__empty">没有匹配的文件</div>
            ) : (
              atMatches.map((f, i) => (
                <button
                  key={f.path}
                  type="button"
                  role="option"
                  aria-selected={i === atIndex}
                  className={[
                    "aui-cabin__at-row",
                    i === atIndex ? "is-active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setAtIndex(i)}
                  onClick={(e) => {
                    e.stopPropagation();
                    pickFile(f);
                  }}
                >
                  <span className="aui-cabin__at-ico" aria-hidden>
                    {f.dir ? "📁" : "📄"}
                  </span>
                  <span className="aui-cabin__at-name">{f.name}</span>
                  <span className="aui-cabin__at-path" title={f.path}>
                    {f.path}
                  </span>
                </button>
              ))
            )}
          </div>
        )}

        <div
          className="aui-cabin__draft"
          onClick={(e) => {
            e.stopPropagation();
            draftRef.current?.focus();
          }}
        >
          <InlineCabinDraft
            ref={draftRef}
            text={text}
            skill={prefixIntact ? skill : null}
            attachments={attachments}
            placeholder={
              attachments.length || prefixIntact ? "" : placeholder
            }
            disabled={disabled || recording}
            onChange={(next) => {
              setText(next);
              const offset = draftRef.current?.getCaretOffset() ?? next.length;
              setCaret(offset);
              syncTriggers(next, offset);
            }}
            onCaretChange={(offset) => {
              setCaret(offset);
              syncTriggers(text, offset);
            }}
            onRemoveSkill={() => {
              if (!skill) return;
              const token = `/${skill}`;
              const next =
                text === token
                  ? ""
                  : text.startsWith(`${token} `)
                    ? text.slice(token.length + 1)
                    : text.startsWith(token)
                      ? text.slice(token.length)
                      : text;
              setSkill(null);
              setText(next);
              setCaret(0);
            }}
            onRemoveAttachment={removeAttachment}
            onKeyDown={onKeyDown}
          />
        </div>

        <div className="aui-cabin__toolbar" onClick={(e) => e.stopPropagation()}>
          <div className="aui-cabin__tools">
            <div className="aui-cabin__menu-anchor">
              <IconBtn
                label="添加附件"
                active={attachOpen}
                onClick={() => {
                  setAttachOpen((v) => !v);
                  setModeOpen(false);
                  setModelOpen(false);
                  onAttachClick?.();
                }}
              >
                <PlusIcon />
              </IconBtn>
              {attachOpen && (
                <div className="aui-cabin__menu aui-cabin__menu--up">
                  {[
                    { id: "image", label: "图片" },
                    { id: "pdf", label: "PDF" },
                    { id: "file", label: "其他文件" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="aui-cabin__menu-item"
                      onClick={() => {
                        setAttachments([
                          ...attachments,
                          {
                            id: `${item.id}:${Date.now()}`,
                            name:
                              item.id === "image"
                                ? "截图.png"
                                : item.id === "pdf"
                                  ? "说明.pdf"
                                  : "notes.md",
                            kind: item.id as InputCabinAttachment["kind"],
                          },
                        ]);
                        setAttachOpen(false);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {recording ? (
              <div className="aui-cabin__wave" aria-hidden>
                <span className="aui-cabin__wave-line" />
                <span className="aui-cabin__wave-bars">
                  {levels.map((level, index) => (
                    <i key={index} style={{ height: Math.round(4 + level * 24) }} />
                  ))}
                </span>
                <span className="aui-cabin__wave-time">{recordingTime}</span>
              </div>
            ) : (
              <>
                {!compact && (
                  <div className="aui-cabin__menu-anchor">
                    <button
                      type="button"
                      className={`aui-cabin__mode aui-cabin__mode--${modeTone}`}
                      aria-haspopup="menu"
                      aria-expanded={modeOpen}
                      onClick={() => {
                        setModeOpen((v) => !v);
                        setModelOpen(false);
                        setAttachOpen(false);
                      }}
                    >
                      <ShieldIcon />
                      <span className="aui-cabin__mode-label">{modeMeta.label}</span>
                      <CaretIcon />
                    </button>
                    {modeOpen && (
                      <div className="aui-cabin__menu aui-cabin__menu--up">
                        {modes.map((m) => (
                          <button
                            key={m.value}
                            type="button"
                            className={[
                              "aui-cabin__menu-item",
                              m.value === mode ? "is-checked" : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            onClick={() => {
                              setMode(m.value);
                              setModeOpen(false);
                            }}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {!compact && coworkerLabel && (
                  <span className="aui-cabin__coworker" title={coworkerLabel}>
                    <UserIcon />
                    <span>{coworkerLabel}</span>
                  </span>
                )}
              </>
            )}
          </div>

          <div className="aui-cabin__actions">
            {!compact && !recording && (
              <div className="aui-cabin__menu-anchor">
                <button
                  type="button"
                  className="aui-cabin__model"
                  aria-haspopup="listbox"
                  aria-expanded={modelOpen}
                  onClick={() => {
                    setModelOpen((v) => !v);
                    setModeOpen(false);
                    setAttachOpen(false);
                  }}
                >
                  <span className="aui-cabin__model-label">{model}</span>
                  <CaretIcon />
                </button>
                {modelOpen && (
                  <div className="aui-cabin__menu aui-cabin__menu--up aui-cabin__menu--right">
                    {models.map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={[
                          "aui-cabin__menu-item",
                          m === model ? "is-checked" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => {
                          setModel(m);
                          setModelOpen(false);
                        }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {allowSpeech && (
              <IconBtn
                label={recording ? "停止语音" : "语音输入"}
                active={recording}
                danger={recording}
                onClick={() => setRecording(!recording)}
              >
                {recording ? <StopIcon /> : <MicIcon />}
              </IconBtn>
            )}

            <button
              type="button"
              aria-label={loading ? "停止生成" : "发送"}
              disabled={!loading && (!canSend || disabled)}
              onClick={handleSend}
              className={[
                "aui-cabin__send",
                loading ? "is-stop" : canSend ? "is-ready" : "is-idle",
              ].join(" ")}
            >
              {loading ? <StopSquareIcon /> : <SendIcon />}
            </button>
          </div>
        </div>
      </div>

      {disclaimer && <p className="aui-cabin__disclaimer">{disclaimer}</p>}
    </div>
  );
}

function IconBtn({
  children,
  label,
  active,
  danger,
  onClick,
}: {
  children: ReactNode;
  label: string;
  active?: boolean;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={[
        "aui-cabin__icon-btn",
        active ? "is-active" : "",
        danger ? "is-recording" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.85">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" className="aui-cabin__mode-ico">
      <path d="M12 3l7 3v5c0 4.5-2.8 7.6-7 9-4.2-1.4-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19c1.4-3 3.7-4.5 6.5-4.5S17.1 16 18.5 19" strokeLinecap="round" />
    </svg>
  );
}

function CaretIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className="aui-cabin__caret" aria-hidden>
      <path d="M7 10l5 5 5-5H7z" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="2.5" />
    </svg>
  );
}

function StopSquareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <rect x="6" y="6" width="12" height="12" rx="2.5" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 19.25V6.5" />
      <path d="M6.75 11.75 12 6.5l5.25 5.25" />
    </svg>
  );
}
