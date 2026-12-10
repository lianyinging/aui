<script setup lang="ts">
import { computed, ref, useSlots, type VNode } from "vue";
import "../styles/tokens.css";
import "./thinking-reasoning.css";

const props = withDefaults(
  defineProps<{
    label?: string;
    durationLabel?: string;
    defaultOpen?: boolean;
    open?: boolean;
    class?: string;
  }>(),
  {
    label: "已思考",
    durationLabel: "5 秒",
    defaultOpen: true,
    class: "",
  },
);

const emit = defineEmits<{ "update:open": [value: boolean] }>();
const uncontrolled = ref(props.defaultOpen);
const isOpen = computed(() => props.open ?? uncontrolled.value);

function toggle() {
  const next = !isOpen.value;
  emit("update:open", next);
  if (props.open === undefined) uncontrolled.value = next;
}

const slots = useSlots();
</script>

<template>
  <div :class="['aui-thinking-reasoning', $props.class]">
    <button
      type="button"
      class="aui-thinking-reasoning__header"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <span class="aui-thinking-reasoning__label">{{ label }}</span>
      <span>{{ durationLabel }}</span>
      <svg
        viewBox="0 0 24 24"
        width="12"
        height="12"
        :class="[
          'aui-thinking-reasoning__chevron',
          isOpen ? 'aui-thinking-reasoning__chevron--open' : '',
        ]"
        aria-hidden="true"
      >
        <path
          d="m4.5 15.75 7.5-7.5 7.5 7.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <div v-if="isOpen" class="aui-thinking-reasoning__body">
      <slot>
        <p>正在阅读请求与当前选区，随后定位鉴权中间件中的 jwt.verify 调用。</p>
        <p>该校验未设置算法白名单，因此用 none 或弱算法签名的令牌也可能被接受。</p>
      </slot>
    </div>
  </div>
</template>
