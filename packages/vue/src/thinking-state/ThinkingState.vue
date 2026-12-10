<script setup lang="ts">
import "../styles/tokens.css";
import "./thinking-state.css";

withDefaults(
  defineProps<{
    label?: string;
    class?: string;
  }>(),
  { label: "思考中", class: "" },
);
</script>

<template>
  <span :class="['aui-thinking', $props.class]">{{ label }}</span>
</template>
