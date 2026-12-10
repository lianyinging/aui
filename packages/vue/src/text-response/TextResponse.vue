<script setup lang="ts">
import "../styles/tokens.css";
import "./text-response.css";
defineProps<{ class?: string }>();
</script>
<template>
  <p :class="['aui-text-response', $props.class]">
    <slot>中间件通过 <code>jwt.verify</code> 校验 JWT。在接受客户端令牌前，请先加上算法白名单。</slot>
  </p>
</template>
