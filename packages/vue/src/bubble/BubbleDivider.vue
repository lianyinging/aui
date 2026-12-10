<script setup lang="ts">
import type { CSSProperties } from "vue";
import "../styles/tokens.css";
import "./bubble.css";

withDefaults(
  defineProps<{
    class?: string;
    style?: CSSProperties;
    content?: unknown;
    type?: "solid" | "dashed" | "dotted" | "plain";
  }>(),
  {
    class: "",
    type: "solid",
  },
);
</script>

<template>
  <div
    :class="['aui-bubble-divider', `aui-bubble-divider--${type}`, $props.class]"
    :style="style"
    role="separator"
  >
    <span v-if="content != null || $slots.default" class="aui-bubble-divider__content">
      <slot>{{ content }}</slot>
    </span>
  </div>
</template>
