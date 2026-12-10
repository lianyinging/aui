<script setup lang="ts">
import type { CSSProperties } from "vue";
import "../styles/tokens.css";
import "./bot-avatar.css";
withDefaults(defineProps<{ class?: string; glyph?: string; style?: CSSProperties }>(), {
  class: "",
  glyph: "✦",
});
</script>
<template>
  <span :class="['aui-bot-avatar', $props.class]" :style="style" aria-hidden="true">{{ glyph }}</span>
</template>
