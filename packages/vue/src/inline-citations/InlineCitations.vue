<script setup lang="ts">
import "../styles/tokens.css";
import "./inline-citations.css";
import type { CitationSource } from "./types";

withDefaults(
  defineProps<{ class?: string; sources?: CitationSource[] }>(),
  {
    class: "",
    sources: () => [
      { id: 1, label: "Anthropic — 工具调用" },
      { id: 2, label: "OpenAI — 引用标注" },
    ],
  },
);
</script>
<template>
  <div :class="['aui-citations', $props.class]">
    <p class="aui-citations__body">
      <slot>
        智能体应在工具运行时流式输出局部界面
        <sup class="aui-citations__sup">[1]</sup>
        ，并把引用紧挨对应论断
        <sup class="aui-citations__sup">[2]</sup>。
      </slot>
    </p>
    <div class="aui-citations__footer">
      <div v-for="s in sources" :key="s.id">{{ s.id }}. {{ s.label }}</div>
    </div>
  </div>
</template>
