<script setup lang="ts">
import { computed, ref } from "vue";
import "../styles/tokens.css";
import "./secure-input.css";

const props = withDefaults(
  defineProps<{
    class?: string;
    modelValue?: string;
    defaultValue?: string;
    placeholder?: string;
    revealLabel?: string;
    hideLabel?: string;
  }>(),
  {
    class: "",
    defaultValue: "",
    placeholder: "••••••••••••",
    revealLabel: "显示",
    hideLabel: "隐藏",
  },
);
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const uncontrolled = ref(props.defaultValue);
const revealed = ref(false);
const current = computed({
  get: () => props.modelValue ?? uncontrolled.value,
  set: (v: string) => {
    emit("update:modelValue", v);
    if (props.modelValue === undefined) uncontrolled.value = v;
  },
});
</script>
<template>
  <div :class="['aui-secure-input', $props.class]">
    <svg viewBox="0 0 24 24" width="16" height="16" class="aui-secure-input__icon" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
    <input
      class="aui-secure-input__field"
      :type="revealed ? 'text' : 'password'"
      v-model="current"
      :placeholder="placeholder"
      autocomplete="off"
      spellcheck="false"
    />
    <button type="button" class="aui-secure-input__toggle" @click="revealed = !revealed">
      {{ revealed ? hideLabel : revealLabel }}
    </button>
  </div>
</template>
