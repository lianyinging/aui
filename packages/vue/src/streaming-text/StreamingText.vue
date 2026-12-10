<script setup lang="ts">
import "../styles/tokens.css";
import "./streaming-text.css";
withDefaults(defineProps<{ class?: string; showCursor?: boolean }>(), { showCursor: true, class: "" });
</script>
<template>
  <p :class="['aui-streaming-text', $props.class]">
    <slot>正在随 token 到达流式输出回答</slot>
    <span v-if="showCursor" class="aui-streaming-text__cursor" aria-hidden="true" />
  </p>
</template>
