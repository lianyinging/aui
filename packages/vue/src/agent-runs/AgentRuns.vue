<script setup lang="ts">
import "../styles/tokens.css";
import "./agent-runs.css";
import type { AgentRunStep } from "./types";

withDefaults(
  defineProps<{
    steps?: AgentRunStep[];
    class?: string;
  }>(),
  {
    steps: () => [
      { label: "制定计划", status: "done" },
      { label: "搜索代码库", status: "done" },
      { label: "编辑 auth.ts", status: "running" },
      { label: "运行测试", status: "pending" },
    ],
    class: "",
  },
);
</script>

<template>
  <div :class="['aui-agent-runs', $props.class]">
    <div
      v-for="s in steps"
      :key="s.label"
      :class="[
        'aui-agent-runs__row',
        s.status === 'pending' ? 'aui-agent-runs__row--pending' : '',
      ]"
    >
      <span
        :class="[
          'aui-agent-runs__dot',
          s.status === 'done' ? 'aui-agent-runs__dot--done' : '',
          s.status === 'running' ? 'aui-agent-runs__dot--running' : '',
        ]"
      >
        {{ s.status === "done" ? "✓" : s.status === "running" ? "·" : "" }}
      </span>
      <span>{{ s.label }}</span>
      <span v-if="s.status === 'running'" class="aui-agent-runs__running">进行中</span>
    </div>
  </div>
</template>
