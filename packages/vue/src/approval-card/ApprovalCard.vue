<script setup lang="ts">
import "../styles/tokens.css";
import "./approval-card.css";
withDefaults(
  defineProps<{
    class?: string;
    title?: string;
    description?: string;
    approveLabel?: string;
    rejectLabel?: string;
  }>(),
  {
    class: "",
    title: "允许写入 auth.ts？",
    description: "智能体希望修改 JWT 校验相关路径。",
    approveLabel: "批准",
    rejectLabel: "拒绝",
  },
);
const emit = defineEmits<{ approve: []; reject: [] }>();
</script>
<template>
  <div :class="['aui-approval-card', $props.class]">
    <div class="aui-approval-card__title">{{ title }}</div>
    <p class="aui-approval-card__desc">{{ description }}</p>
    <div class="aui-approval-card__actions">
      <button type="button" class="aui-approval-card__btn aui-approval-card__btn--approve" @click="emit('approve')">
        {{ approveLabel }}
      </button>
      <button type="button" class="aui-approval-card__btn aui-approval-card__btn--reject" @click="emit('reject')">
        {{ rejectLabel }}
      </button>
    </div>
  </div>
</template>
