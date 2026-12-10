<script setup lang="ts">
import { computed, h, type VNode } from "vue";
import "../styles/tokens.css";
import "./message-actions.css";
import type { MessageAction, MessageActionsMetaItem } from "./types";

const props = withDefaults(
  defineProps<{
    class?: string;
    variant?: "pill" | "footnote";
    actions?: MessageAction[];
    meta?: MessageActionsMetaItem[] | unknown;
  }>(),
  {
    class: "",
    variant: "footnote",
    actions: undefined,
    meta: undefined,
  },
);

const emit = defineEmits<{ action: [id: string] }>();

const FOOTNOTE_ACTIONS: MessageAction[] = [
  { id: "copy", label: "复制" },
  { id: "up", label: "赞" },
  { id: "down", label: "踩" },
];

const PILL_ACTIONS: MessageAction[] = [
  { id: "copy", label: "复制" },
  { id: "retry", label: "重试" },
  { id: "share", label: "分享" },
  { id: "up", label: "赞" },
  { id: "down", label: "踩" },
];

function makeIcon(...children: VNode[]) {
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: "15",
      height: "15",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    },
    children,
  );
}

const BUILTIN_ICONS: Record<string, () => VNode> = {
  copy: () =>
    makeIcon(
      h("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
      h("path", { d: "M5 15V5a2 2 0 0 1 2-2h10" }),
    ),
  up: () =>
    makeIcon(
      h("path", {
        d: "M7 11v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h2l4.2-7.2A2 2 0 0 1 12 3h.5a2 2 0 0 1 1.9 2.5L13.5 10H19a2 2 0 0 1 2 2.3l-1 6A2 2 0 0 1 18 20h-7",
      }),
    ),
  like: () => BUILTIN_ICONS.up(),
  down: () =>
    makeIcon(
      h("path", {
        d: "M17 13V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2l-4.2 7.2A2 2 0 0 1 10 21h-.5a2 2 0 0 1-1.9-2.5L8.5 14H5a2 2 0 0 1-2-2.3l1-6A2 2 0 0 1 6 4h7",
      }),
    ),
  dislike: () => BUILTIN_ICONS.down(),
  retry: () =>
    makeIcon(
      h("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
      h("path", { d: "M3 4v5h5" }),
    ),
  share: () =>
    makeIcon(
      h("circle", { cx: "18", cy: "5", r: "2.5" }),
      h("circle", { cx: "6", cy: "12", r: "2.5" }),
      h("circle", { cx: "18", cy: "19", r: "2.5" }),
      h("path", { d: "M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6" }),
    ),
  edit: () =>
    makeIcon(
      h("path", { d: "M12 20h9" }),
      h("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" }),
    ),
};

const resolvedActions = computed(() => {
  if (props.actions) return props.actions;
  return props.variant === "pill" ? PILL_ACTIONS : FOOTNOTE_ACTIONS;
});

function resolveIcon(action: MessageAction) {
  if (action.icon !== undefined) return action.icon;
  const factory = BUILTIN_ICONS[action.id];
  return factory ? factory() : null;
}

function isMetaList(value: unknown): value is MessageActionsMetaItem[] {
  return Array.isArray(value);
}
</script>

<template>
  <div
    :class="['aui-message-actions', `aui-message-actions--${variant}`, $props.class]"
    role="toolbar"
  >
    <div class="aui-message-actions__group">
      <button
        v-for="a in resolvedActions"
        :key="a.id"
        type="button"
        class="aui-message-actions__btn"
        :aria-label="a.label"
        :title="a.label"
        @click="emit('action', a.id)"
      >
        <template v-if="variant === 'footnote'">
          <template v-if="resolveIcon(a)">
            <component :is="() => resolveIcon(a)" />
          </template>
          <template v-else>{{ a.label }}</template>
        </template>
        <template v-else>{{ a.label }}</template>
      </button>
    </div>

    <div v-if="variant === 'footnote' && meta != null" class="aui-message-actions__meta">
      <template v-if="isMetaList(meta)">
        <template v-for="(item, index) in meta" :key="item.key ?? index">
          <a
            v-if="item.href"
            class="aui-message-actions__meta-item aui-message-actions__meta-link"
            :href="item.href"
            @click="item.onClick?.()"
          >
            {{ item.label }}
          </a>
          <button
            v-else-if="item.onClick"
            type="button"
            class="aui-message-actions__meta-item aui-message-actions__meta-link"
            @click="item.onClick()"
          >
            {{ item.label }}
          </button>
          <span v-else class="aui-message-actions__meta-item">{{ item.label }}</span>
        </template>
      </template>
      <template v-else>{{ meta }}</template>
    </div>
  </div>
</template>
