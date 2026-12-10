<script setup lang="ts">
import { computed } from "vue";
import "../styles/tokens.css";
import "./context-meter.css";
const props = withDefaults(
  defineProps<{
    class?: string;
    title?: string;
    value?: number;
    usedLabel?: string;
    totalLabel?: string;
  }>(),
  {
    class: "",
    title: "上下文",
    value: 68,
    usedLabel: "136k",
    totalLabel: "200k tokens",
  },
);
const pct = computed(() => Math.max(0, Math.min(100, props.value)));
</script>
<template>
  <div :class="['aui-context-meter', $props.class]">
    <div class="aui-context-meter__header">
      <span class="aui-context-meter__title">{{ title }}</span>
      <span class="aui-context-meter__percent">{{ pct }}%</span>
    </div>
    <div class="aui-context-meter__track" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
      <div class="aui-context-meter__fill" :style="{ width: pct + '%' }" />
    </div>
    <div class="aui-context-meter__meta">{{ usedLabel }} / {{ totalLabel }}</div>
  </div>
</template>
