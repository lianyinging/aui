<script setup lang="ts">
import type { CSSProperties } from "vue";
import "../styles/tokens.css";
import "./bubble.css";
import type { BubbleShape, BubbleVariant } from "./types";

withDefaults(
  defineProps<{
    class?: string;
    style?: CSSProperties;
    content?: unknown;
    variant?: BubbleVariant;
    shape?: BubbleShape;
  }>(),
  {
    class: "",
    variant: "shadow",
    shape: "round",
  },
);
</script>

<template>
  <div
    :class="[
      'aui-bubble-system',
      `aui-bubble-system--${variant}`,
      `aui-bubble-system--shape-${shape}`,
      $props.class,
    ]"
    :style="style"
  >
    <div class="aui-bubble-system__body">
      <div class="aui-bubble-system__content">
        <slot>{{ content }}</slot>
      </div>
    </div>
  </div>
</template>
