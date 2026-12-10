<script setup lang="ts">
import { computed, ref } from "vue";
import "../styles/tokens.css";
import "./reasoning-effort.css";
import type { ReasoningLevel } from "./types";

const props = withDefaults(
  defineProps<{
    class?: string;
    label?: string;
    modelValue?: ReasoningLevel;
    defaultValue?: ReasoningLevel;
    options?: { value: ReasoningLevel; label: string }[];
  }>(),
  {
    class: "",
    label: "推理强度",
    defaultValue: "medium",
    options: () => [
      { value: "low", label: "低" },
      { value: "medium", label: "中" },
      { value: "high", label: "高" },
    ],
  },
);
const emit = defineEmits<{ "update:modelValue": [value: ReasoningLevel] }>();
const uncontrolled = ref(props.defaultValue);
const current = computed(() => props.modelValue ?? uncontrolled.value);
function setValue(v: ReasoningLevel) {
  emit("update:modelValue", v);
  if (props.modelValue === undefined) uncontrolled.value = v;
}
</script>
<template>
  <div :class="['aui-reasoning-effort', $props.class]">
    <div class="aui-reasoning-effort__label">{{ label }}</div>
    <div class="aui-reasoning-effort__group" role="radiogroup" :aria-label="label">
      <button
        v-for="opt in options"
        :key="opt.value"
        type="button"
        role="radio"
        :aria-checked="current === opt.value"
        :class="[
          'aui-reasoning-effort__option',
          current === opt.value ? 'aui-reasoning-effort__option--active' : '',
        ]"
        @click="setValue(opt.value)"
      >
        {{ opt.label }}
      </button>
    </div>
  </div>
</template>
