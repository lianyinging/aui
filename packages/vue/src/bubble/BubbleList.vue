<script setup lang="ts">
import { nextTick, ref, watch, type CSSProperties } from "vue";
import "../styles/tokens.css";
import "./bubble.css";
import Bubble from "./Bubble.vue";
import BubbleSystem from "./BubbleSystem.vue";
import BubbleDivider from "./BubbleDivider.vue";
import type { BubbleItemType, RoleType } from "./types";

const props = withDefaults(
  defineProps<{
    class?: string;
    style?: CSSProperties;
    autoScroll?: boolean;
    items?: BubbleItemType[];
    roles?: RoleType;
  }>(),
  {
    class: "",
    autoScroll: true,
    items: () => [],
  },
);

const emit = defineEmits<{ scroll: [e: Event] }>();

const rootRef = ref<HTMLDivElement | null>(null);
const scrollRef = ref<HTMLDivElement | null>(null);

watch(
  () => props.items,
  async () => {
    if (!props.autoScroll) return;
    await nextTick();
    const box = scrollRef.value;
    if (box) box.scrollTop = box.scrollHeight;
  },
  { deep: true },
);

function roleOf(item: BubbleItemType) {
  return props.roles?.[item.role ?? ""] ?? {};
}

function scrollTo(options: {
  key?: string | number;
  top?: number | "bottom" | "top";
  offset?: number;
  behavior?: ScrollBehavior;
  block?: ScrollLogicalPosition;
}) {
  const box = scrollRef.value;
  if (!box) return;
  const behavior = options.behavior ?? "smooth";
  if (options.key != null) {
    const el = box.querySelector<HTMLElement>(
      `[data-bubble-key="${CSS.escape(String(options.key))}"]`,
    );
    el?.scrollIntoView({ behavior, block: options.block ?? "nearest" });
    return;
  }
  let top = 0;
  if (options.top === "bottom") top = box.scrollHeight;
  else if (options.top === "top") top = 0;
  else if (typeof options.top === "number") top = options.top;
  box.scrollTo({ top: top + (options.offset ?? 0), behavior });
}

defineExpose({
  get nativeElement() {
    return rootRef.value;
  },
  get scrollBoxNativeElement() {
    return scrollRef.value;
  },
  scrollTo,
});
</script>

<template>
  <div ref="rootRef" :class="['aui-bubble-list', $props.class]" :style="style">
    <div
      ref="scrollRef"
      class="aui-bubble-list__scroll"
      @scroll="emit('scroll', $event)"
    >
      <template v-for="item in items" :key="item.key">
        <div v-if="item.role === 'system'" :data-bubble-key="item.key">
          <BubbleSystem :content="(item.content as any)" :variant="item.variant" :shape="item.shape" />
        </div>
        <div v-else-if="item.role === 'divider'" :data-bubble-key="item.key">
          <BubbleDivider :content="(item.content as any)" />
        </div>
        <div v-else :data-bubble-key="item.key" class="aui-bubble-list__item">
          <Bubble
            :content="item.content"
            :loading="item.loading"
            :placement="item.placement ?? roleOf(item).placement"
            :variant="item.variant ?? roleOf(item).variant"
            :shape="item.shape ?? roleOf(item).shape"
            :typing="(item.typing as any) ?? roleOf(item).typing"
          >
            <template v-if="roleOf(item).header" #header>
              <component
                :is="typeof roleOf(item).header === 'function' ? (roleOf(item).header as Function) : (() => roleOf(item).header)"
              />
            </template>
            <template v-if="roleOf(item).avatar" #avatar>
              <component
                :is="typeof roleOf(item).avatar === 'function' ? (roleOf(item).avatar as Function) : (() => roleOf(item).avatar)"
              />
            </template>
          </Bubble>
        </div>
      </template>
    </div>
  </div>
</template>
