<script setup lang="ts">
import { computed } from "vue";
import "../styles/tokens.css";
import "./task-list.css";
import type { TaskItem } from "./types";

const props = withDefaults(
  defineProps<{ class?: string; title?: string; items?: TaskItem[] }>(),
  {
    title: "待办",
    class: "",
    items: () => [
      { label: "定位 jwt.verify", status: "done" },
      { label: "添加算法白名单", status: "running" },
      { label: "覆盖 none 算法攻击", status: "pending" },
    ],
  },
);
const done = computed(() => props.items.filter((i) => i.status === "done").length);
</script>
<template>
  <div :class="['aui-task-list', $props.class]">
    <div class="aui-task-list__header">
      <span class="aui-task-list__title">{{ title }}</span>
      <span class="aui-task-list__count">{{ done }}/{{ items.length }}</span>
    </div>
    <ul class="aui-task-list__items">
      <li
        v-for="item in items"
        :key="item.id ?? item.label"
        :class="['aui-task-list__item', item.status === 'done' ? 'aui-task-list__item--done' : '']"
      >
        <span
          :class="[
            'aui-task-list__check',
            item.status === 'done' ? 'aui-task-list__check--done' : '',
            item.status === 'running' ? 'aui-task-list__check--running' : '',
          ]"
        />
        <span>{{ item.label }}</span>
      </li>
    </ul>
  </div>
</template>
