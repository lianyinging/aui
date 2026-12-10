<script setup lang="ts">
import "../styles/tokens.css";
import "./audio-waves.css";

withDefaults(defineProps<{ class?: string; heights?: number[]; active?: boolean }>(), {
  heights: () => [
    22, 28, 36, 30, 24, 32, 40, 34, 26, 38, 42, 30, 22, 28, 36, 44, 32, 24, 30, 38, 34, 26, 40, 36,
    28, 22, 32, 36,
  ],
  active: true,
  class: "",
});
</script>
<template>
  <div :class="['aui-audio-waves', $props.class]" :aria-hidden="!active">
    <span
      v-for="(h, i) in heights"
      :key="i"
      class="aui-audio-waves__bar"
      :style="{
        height: h + 'px',
        animationDuration: active ? `${0.8 + (i % 5) * 0.12}s` : undefined,
        animationDelay: active ? `${i * 0.04}s` : undefined,
        animationPlayState: active ? 'running' : 'paused',
      }"
    />
  </div>
</template>
