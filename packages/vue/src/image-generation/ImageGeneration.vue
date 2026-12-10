<script setup lang="ts">
import "../styles/tokens.css";
import "./image-generation.css";
withDefaults(defineProps<{ class?: string; label?: string; sizeLabel?: string }>(), {
  label: "生成中…",
  sizeLabel: "1024 × 1024",
  class: "",
});
</script>
<template>
  <div :class="['aui-image-gen', $props.class]">
    <div class="aui-image-gen__canvas">
      <div class="aui-image-gen__grid">
        <span v-for="i in 64" :key="i" />
      </div>
    </div>
    <div class="aui-image-gen__meta">
      <span>{{ label }}</span>
      <span>{{ sizeLabel }}</span>
    </div>
  </div>
</template>
