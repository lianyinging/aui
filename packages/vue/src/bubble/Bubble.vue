<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch, type CSSProperties } from "vue";
import "../styles/tokens.css";
import "./bubble.css";
import type {
  BubbleAnimationOption,
  BubbleFooterPlacement,
  BubblePlacement,
  BubbleShape,
  BubbleVariant,
  EditableBubbleOption,
} from "./types";

const props = withDefaults(
  defineProps<{
    class?: string;
    style?: CSSProperties;
    content?: unknown;
    loading?: boolean;
    placement?: BubblePlacement;
    shape?: BubbleShape;
    variant?: BubbleVariant;
    streaming?: boolean;
    typing?: boolean | BubbleAnimationOption;
    editable?: boolean | EditableBubbleOption;
    footerPlacement?: BubbleFooterPlacement;
  }>(),
  {
    class: "",
    loading: false,
    placement: "start",
    shape: "default",
    variant: "filled",
    streaming: false,
    typing: false,
    editable: false,
    footerPlacement: "outer-start",
  },
);

const emit = defineEmits<{
  typing: [rendererContent: string, currentContent: string];
  typingComplete: [content?: string];
  editConfirm: [content: string];
  editCancel: [];
}>();

function normalizeTyping(typing: typeof props.typing): BubbleAnimationOption | false {
  if (!typing) return false;
  if (typing === true) return { effect: "fade-in", step: 6, interval: 100, keepPrefix: true };
  return { effect: "fade-in", step: 6, interval: 100, keepPrefix: true, ...typing };
}

const stringContent = computed(() =>
  typeof props.content === "string" ? props.content : null,
);

const typed = ref(stringContent.value ?? "");
const typingDone = ref(true);
let timer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => [stringContent.value, JSON.stringify(props.typing)] as const,
  () => {
    if (timer) clearTimeout(timer);
    const opt = normalizeTyping(props.typing);
    const text = stringContent.value;
    if (!opt || text == null) {
      typed.value = text ?? "";
      typingDone.value = true;
      return;
    }
    if (opt.effect === "fade-in") {
      typed.value = text;
      typingDone.value = true;
      emit("typingComplete", text);
      return;
    }
    typed.value = "";
    typingDone.value = false;
    let index = 0;
    const tick = () => {
      const step = Array.isArray(opt.step)
        ? Math.max(1, Math.floor(opt.step[0] + Math.random() * (opt.step[1] - opt.step[0] + 1)))
        : Math.max(1, opt.step ?? 6);
      index = Math.min(text.length, index + step);
      typed.value = text.slice(0, index);
      emit("typing", typed.value, text);
      if (index >= text.length) {
        typingDone.value = true;
        emit("typingComplete", text);
        return;
      }
      timer = setTimeout(tick, opt.interval ?? 100);
    };
    timer = setTimeout(tick, opt.interval ?? 100);
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});

const editableOpt = computed(() => {
  if (!props.editable) return false as const;
  if (props.editable === true) return { editing: true, okText: "确认", cancelText: "取消" };
  return { editing: false, okText: "确认", cancelText: "取消", ...props.editable };
});

const draft = ref(stringContent.value ?? "");
watch(stringContent, (v) => {
  if (v != null) draft.value = v;
});

const typingOpt = computed(() => normalizeTyping(props.typing));
const isInnerFooter = computed(
  () =>
    props.footerPlacement === "inner-start" || props.footerPlacement === "inner-end",
);

const rootClass = computed(() =>
  [
    "aui-bubble",
    `aui-bubble--${props.placement}`,
    `aui-bubble--${props.variant}`,
    `aui-bubble--shape-${props.shape}`,
    props.class,
  ]
    .filter(Boolean)
    .join(" "),
);

const contentClass = computed(() =>
  [
    "aui-bubble__content",
    typingOpt.value && typingOpt.value.effect === "typing" && !typingDone.value
      ? "aui-bubble__content--typing"
      : "",
    typingOpt.value && typingOpt.value.effect === "fade-in"
      ? "aui-bubble__content--fade-in"
      : "",
  ]
    .filter(Boolean)
    .join(" "),
);

const displayText = computed(() => {
  if (stringContent.value != null && typingOpt.value && typingOpt.value.effect === "typing") {
    return typed.value;
  }
  if (typeof props.content === "string" || typeof props.content === "number") {
    return String(props.content);
  }
  return null;
});
</script>

<template>
  <div :class="rootClass" :style="style">
    <div v-if="$slots.avatar" class="aui-bubble__avatar">
      <slot name="avatar" />
    </div>

    <div class="aui-bubble__body">
      <div v-if="$slots.header" class="aui-bubble__header">
        <slot name="header" />
      </div>

      <div :class="contentClass">
        <slot v-if="loading" name="loading">
          <span class="aui-bubble__loading">
            <span class="aui-bubble__dots" aria-hidden>
              <span /><span /><span />
            </span>
          </span>
        </slot>
        <div v-else-if="editableOpt && editableOpt.editing" class="aui-bubble__edit">
          <textarea v-model="draft" aria-label="编辑消息" />
          <div class="aui-bubble__edit-actions">
            <button type="button" @click="emit('editCancel')">
              {{ editableOpt.cancelText }}
            </button>
            <button type="button" data-primary="true" @click="emit('editConfirm', draft)">
              {{ editableOpt.okText }}
            </button>
          </div>
        </div>
        <slot v-else name="content">
          <template v-if="displayText != null">{{ displayText }}</template>
        </slot>

        <div
          v-if="isInnerFooter && $slots.footer"
          :class="['aui-bubble__footer', `aui-bubble__footer--${footerPlacement}`]"
        >
          <slot name="footer" />
        </div>
      </div>

      <div
        v-if="!isInnerFooter && $slots.footer"
        :class="['aui-bubble__footer', `aui-bubble__footer--${footerPlacement}`]"
      >
        <slot name="footer" />
      </div>
    </div>

    <div v-if="$slots.extra" class="aui-bubble__extra">
      <slot name="extra" />
    </div>
  </div>
</template>
