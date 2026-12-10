<script setup lang="ts">
import { computed, ref } from "vue";
import "../styles/tokens.css";
import "./voice-chat.css";

const props = withDefaults(
  defineProps<{
    class?: string;
    listening?: boolean;
    defaultListening?: boolean;
    listeningLabel?: string;
    idleLabel?: string;
  }>(),
  {
    class: "",
    defaultListening: true,
    listeningLabel: "正在聆听…",
    idleLabel: "点击开始语音",
  },
);
const emit = defineEmits<{ "update:listening": [value: boolean] }>();
const uncontrolled = ref(props.defaultListening);
const active = computed(() => props.listening ?? uncontrolled.value);
function toggle() {
  const next = !active.value;
  emit("update:listening", next);
  if (props.listening === undefined) uncontrolled.value = next;
}
</script>
<template>
  <div :class="['aui-voice-chat', $props.class]">
    <button
      type="button"
      :class="['aui-voice-chat__btn', active ? '' : 'aui-voice-chat__btn--idle']"
      :aria-pressed="active"
      :aria-label="active ? listeningLabel : idleLabel"
      @click="toggle"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
      </svg>
      <span class="aui-voice-chat__ring" />
    </button>
    <span class="aui-voice-chat__label">{{ active ? listeningLabel : idleLabel }}</span>
  </div>
</template>
