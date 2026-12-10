"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
} from "react";
import type { InputCabinAttachment } from "./InputCabinPro";

const CHIP_CLASS = "aui-cabin__mention-chip";
const SKILL_CLASS = "aui-cabin__skill-chip";
const TEXT_CLASS = "aui-cabin__text";

export type InlineCabinDraftHandle = {
  focus: () => void;
  getCaretOffset: () => number;
  setCaretOffset: (offset: number) => void;
};

type Props = {
  text: string;
  skill?: string | null;
  attachments: InputCabinAttachment[];
  placeholder?: string;
  disabled?: boolean;
  ariaLabel?: string;
  onChange: (text: string) => void;
  onCaretChange?: (offset: number) => void;
  onRemoveSkill?: () => void;
  onRemoveAttachment?: (id: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
};

/** WorkBuddy: landed skill keeps `/${name}` or `/${name} …` in plain text. */
export function skillPrefix(text: string, skill: string | null | undefined): string {
  if (!skill) return "";
  const token = `/${skill}`;
  if (text === token) return token;
  if (text.startsWith(`${token} `)) return `${token} `;
  return "";
}

export function stripSkillPrefix(text: string, skill: string | null | undefined): string {
  const prefix = skillPrefix(text, skill);
  return prefix ? text.slice(prefix.length) : text;
}

function withSkillPrefix(plain: string, skill: string | null | undefined): string {
  if (!skill) return plain;
  if (!plain) return `/${skill} `;
  return `/${skill} ${plain}`;
}

function chipGlyph(kind?: InputCabinAttachment["kind"]) {
  if (kind === "image") return "🖼";
  if (kind === "pdf") return "PDF";
  return "📄";
}

function createSkillChip(name: string, onRemove?: () => void) {
  const chip = document.createElement("span");
  chip.className = SKILL_CLASS;
  chip.contentEditable = "false";
  chip.dataset.skillName = name;

  const lead = document.createElement("button");
  lead.type = "button";
  lead.className = "aui-cabin__mention-lead";
  lead.setAttribute("aria-label", "移除技能");
  lead.innerHTML =
    '<span class="aui-cabin__mention-ico">/</span><span class="aui-cabin__mention-x">×</span>';
  lead.addEventListener("mousedown", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  lead.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    onRemove?.();
  });

  const label = document.createElement("span");
  label.className = "aui-cabin__mention-label";
  label.textContent = name;

  chip.append(lead, label);
  return chip;
}

function createMentionChip(
  att: InputCabinAttachment,
  onRemove?: (id: string) => void,
) {
  const chip = document.createElement("span");
  chip.className = CHIP_CLASS;
  chip.contentEditable = "false";
  chip.dataset.attachId = att.id;
  chip.dataset.attachName = att.name;
  if (att.kind) chip.dataset.attachKind = att.kind;

  const lead = document.createElement("button");
  lead.type = "button";
  lead.className = "aui-cabin__mention-lead";
  lead.setAttribute("aria-label", `移除 ${att.name}`);
  lead.innerHTML = `<span class="aui-cabin__mention-ico">${chipGlyph(att.kind)}</span><span class="aui-cabin__mention-x">×</span>`;
  lead.addEventListener("mousedown", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  });
  lead.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    onRemove?.(att.id);
  });

  const label = document.createElement("span");
  label.className = "aui-cabin__mention-label";
  label.textContent = att.name;

  chip.append(lead, label);
  return chip;
}

function createTextSpan(text: string) {
  const span = document.createElement("span");
  span.className = TEXT_CLASS;
  span.append(document.createTextNode(text.length ? text : "\u200B"));
  return span;
}

function ensureTextSpan(root: HTMLElement) {
  let text = root.querySelector(`.${TEXT_CLASS}`) as HTMLElement | null;
  if (!text) {
    text = createTextSpan("");
    root.append(text);
  }
  return text;
}

function normalizeTextContent(raw: string) {
  return raw.replace(/\u200B/g, "");
}

function readPlainText(root: HTMLElement) {
  const text = root.querySelector(`.${TEXT_CLASS}`);
  return normalizeTextContent(text?.textContent ?? "");
}

function getCaretInText(root: HTMLElement) {
  const text = root.querySelector(`.${TEXT_CLASS}`);
  const sel = window.getSelection();
  if (!text || !sel || sel.rangeCount === 0) return readPlainText(root).length;
  const range = sel.getRangeAt(0);
  if (!text.contains(range.startContainer)) {
    return readPlainText(root).length;
  }
  const pre = range.cloneRange();
  pre.selectNodeContents(text);
  pre.setEnd(range.startContainer, range.startOffset);
  return normalizeTextContent(pre.toString()).length;
}

function setCaretInText(root: HTMLElement, offset: number) {
  const text = ensureTextSpan(root);
  let node = text.firstChild as Text | null;
  if (!node || node.nodeType !== Node.TEXT_NODE) {
    text.replaceChildren();
    node = document.createTextNode("\u200B");
    text.append(node);
  }
  const raw = node.textContent ?? "";
  const plain = normalizeTextContent(raw);
  const pos = Math.max(0, Math.min(offset, plain.length));
  const domOffset = raw.startsWith("\u200B") ? pos + (plain.length === 0 ? 0 : 1) : pos;
  const clamped = Math.max(0, Math.min(domOffset, raw.length));
  const range = document.createRange();
  range.setStart(node, clamped);
  range.collapse(true);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
}

function writeTextSpan(root: HTMLElement, next: string, caret?: number) {
  const text = ensureTextSpan(root);
  const value = next.length ? next : "\u200B";
  if (text.textContent !== value) {
    text.textContent = value;
  }
  if (caret != null) setCaretInText(root, caret);
}

function renderShell(
  root: HTMLElement,
  skill: string | null | undefined,
  attachments: InputCabinAttachment[],
  fullText: string,
  caretInDisplay: number,
  onRemoveSkill?: () => void,
  onRemoveAttachment?: (id: string) => void,
) {
  root.replaceChildren();

  const landed = Boolean(skillPrefix(fullText, skill));
  if (landed && skill) {
    root.append(createSkillChip(skill, onRemoveSkill));
    root.append(document.createTextNode("\u00A0"));
  }

  for (const att of attachments) {
    root.append(createMentionChip(att, onRemoveAttachment));
    root.append(document.createTextNode("\u00A0"));
  }

  const display = stripSkillPrefix(fullText, landed ? skill : null);
  root.append(createTextSpan(display));
  setCaretInText(root, caretInDisplay);
}

function chipsSignature(
  skill: string | null | undefined,
  attachments: InputCabinAttachment[],
) {
  return `${skill ?? ""}|${attachments.map((a) => `${a.id}:${a.name}:${a.kind ?? ""}`).join(",")}`;
}

export const InlineCabinDraft = forwardRef<InlineCabinDraftHandle, Props>(
  function InlineCabinDraft(props, ref) {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const internal = useRef(false);
    const mounted = useRef(false);
    const lastText = useRef(props.text);
    const lastSig = useRef(chipsSignature(props.skill, props.attachments));
    const skillRef = useRef(props.skill);
    const attachmentsRef = useRef(props.attachments);
    skillRef.current = props.skill;
    attachmentsRef.current = props.attachments;

    const onChangeRef = useRef(props.onChange);
    onChangeRef.current = props.onChange;
    const onCaretRef = useRef(props.onCaretChange);
    onCaretRef.current = props.onCaretChange;
    const onRemoveSkillRef = useRef(props.onRemoveSkill);
    onRemoveSkillRef.current = props.onRemoveSkill;
    const onRemoveAttachmentRef = useRef(props.onRemoveAttachment);
    onRemoveAttachmentRef.current = props.onRemoveAttachment;

    const syncEmpty = (root: HTMLElement, plain: string) => {
      const empty =
        !plain.trim() &&
        !skillRef.current &&
        attachmentsRef.current.length === 0;
      root.setAttribute("data-empty", empty ? "1" : "0");
    };

    const rebuild = useCallback((caretInDisplay?: number) => {
      const root = rootRef.current;
      if (!root) return;
      const display = stripSkillPrefix(lastText.current, skillRef.current);
      const caret = caretInDisplay ?? display.length;
      internal.current = true;
      renderShell(
        root,
        skillRef.current,
        attachmentsRef.current,
        lastText.current,
        caret,
        () => onRemoveSkillRef.current?.(),
        (id) => onRemoveAttachmentRef.current?.(id),
      );
      syncEmpty(root, lastText.current);
      requestAnimationFrame(() => {
        internal.current = false;
      });
    }, []);

    useImperativeHandle(ref, () => ({
      focus: () => {
        const root = rootRef.current;
        if (!root) return;
        root.focus();
        setCaretInText(root, getCaretInText(root));
      },
      getCaretOffset: () => {
        const root = rootRef.current;
        if (!root) return 0;
        const display = getCaretInText(root);
        const prefix = skillPrefix(lastText.current, skillRef.current);
        return prefix.length + display;
      },
      setCaretOffset: (offset: number) => {
        const root = rootRef.current;
        if (!root) return;
        const prefix = skillPrefix(lastText.current, skillRef.current);
        const display = Math.max(0, offset - prefix.length);
        root.focus();
        setCaretInText(root, display);
        onCaretRef.current?.(offset);
      },
    }));

    useLayoutEffect(() => {
      const root = rootRef.current;
      if (!root) return;
      const sig = chipsSignature(props.skill, props.attachments);
      const chipsChanged = sig !== lastSig.current;
      lastSig.current = sig;

      if (!mounted.current || chipsChanged) {
        mounted.current = true;
        lastText.current = props.text;
        rebuild();
        return;
      }

      if (props.text === lastText.current) {
        syncEmpty(root, props.text);
        return;
      }

      const prefix = skillPrefix(props.text, props.skill);
      const prevDisplayCaret = getCaretInText(root);
      lastText.current = props.text;
      internal.current = true;
      writeTextSpan(root, stripSkillPrefix(props.text, props.skill), prevDisplayCaret);
      // If skill prefix just landed via text change, need full rebuild for the chip.
      if (prefix && !root.querySelector(`.${SKILL_CLASS}`)) {
        rebuild(stripSkillPrefix(props.text, props.skill).length);
        return;
      }
      syncEmpty(root, props.text);
      requestAnimationFrame(() => {
        internal.current = false;
      });
    }, [props.text, props.skill, props.attachments, rebuild]);

    useEffect(() => {
      const root = rootRef.current;
      if (!root) return;
      const onSel = () => {
        if (internal.current) return;
        if (document.activeElement !== root && !root.contains(document.activeElement)) {
          return;
        }
        const prefix = skillPrefix(lastText.current, skillRef.current);
        onCaretRef.current?.(prefix.length + getCaretInText(root));
      };
      document.addEventListener("selectionchange", onSel);
      return () => document.removeEventListener("selectionchange", onSel);
    }, []);

    const emitFromDom = () => {
      const root = rootRef.current;
      if (!root || internal.current) return;

      const text = ensureTextSpan(root);
      const stray: string[] = [];
      for (const node of Array.from(root.childNodes)) {
        if (node === text) continue;
        if (
          node.nodeType === Node.ELEMENT_NODE &&
          ((node as HTMLElement).classList.contains(CHIP_CLASS) ||
            (node as HTMLElement).classList.contains(SKILL_CLASS))
        ) {
          continue;
        }
        if (node.nodeType === Node.TEXT_NODE) {
          const raw = node.textContent ?? "";
          if (raw === "\u00A0") continue;
          stray.push(raw.replace(/\u00A0/g, " "));
          node.textContent = "\u00A0";
          continue;
        }
        if (node.nodeType === Node.ELEMENT_NODE) {
          stray.push((node as HTMLElement).innerText || "");
          node.parentNode?.removeChild(node);
        }
      }
      if (stray.length) {
        const merged = normalizeTextContent(text.textContent ?? "") + stray.join("");
        writeTextSpan(root, merged, merged.length);
      }

      const display = readPlainText(root);
      const skillStill =
        Boolean(root.querySelector(`.${SKILL_CLASS}`)) && skillRef.current
          ? skillRef.current
          : null;
      const full = withSkillPrefix(display, skillStill);
      lastText.current = full;
      syncEmpty(root, full);
      const prefix = skillPrefix(full, skillStill);
      onCaretRef.current?.(prefix.length + getCaretInText(root));
      onChangeRef.current(full);
    };

    return (
      <div
        ref={rootRef}
        className="aui-cabin__editor"
        contentEditable={!props.disabled}
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={props.ariaLabel || "输入仓"}
        data-placeholder={props.placeholder || ""}
        data-empty="1"
        onMouseDown={(e) => {
          if (e.target === rootRef.current) {
            e.preventDefault();
            rootRef.current?.focus();
            setCaretInText(rootRef.current!, readPlainText(rootRef.current!).length);
          }
        }}
        onClick={(e) => e.stopPropagation()}
        onInput={() => emitFromDom()}
        onKeyDown={(e) => {
          if (e.key === "Backspace") {
            const root = rootRef.current;
            if (root && getCaretInText(root) === 0 && readPlainText(root) === "") {
              const atts = attachmentsRef.current;
              if (atts.length > 0) {
                e.preventDefault();
                onRemoveAttachmentRef.current?.(atts[atts.length - 1]!.id);
                return;
              }
              if (skillRef.current && root.querySelector(`.${SKILL_CLASS}`)) {
                e.preventDefault();
                onRemoveSkillRef.current?.();
                return;
              }
            }
          }
          props.onKeyDown?.(e);
        }}
        onPaste={(e) => {
          e.preventDefault();
          const paste = e.clipboardData.getData("text/plain");
          const root = rootRef.current;
          if (!root) return;
          const caret = getCaretInText(root);
          const cur = readPlainText(root);
          const nextDisplay = cur.slice(0, caret) + paste + cur.slice(caret);
          const skillStill =
            Boolean(root.querySelector(`.${SKILL_CLASS}`)) && skillRef.current
              ? skillRef.current
              : null;
          const full = withSkillPrefix(nextDisplay, skillStill);
          lastText.current = full;
          internal.current = true;
          writeTextSpan(root, nextDisplay, caret + paste.length);
          syncEmpty(root, full);
          requestAnimationFrame(() => {
            internal.current = false;
          });
          onChangeRef.current(full);
          const prefix = skillPrefix(full, skillStill);
          onCaretRef.current?.(prefix.length + caret + paste.length);
        }}
      />
    );
  },
);
