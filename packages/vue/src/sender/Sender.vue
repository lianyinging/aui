<script setup lang="ts">
import { computed, ref } from "vue";
import "../styles/tokens.css";
import "./sender.css";
import type { SenderSubmitPayload } from "./types";

const props = withDefaults(
  defineProps<{
    class?: string;
    compact?: boolean;
    skillLabel?: string | null;
    topics?: string[];
    deepSearch?: boolean;
    defaultDeepSearch?: boolean;
    loading?: boolean;
    defaultLoading?: boolean;
    allowSpeech?: boolean;
    recording?: boolean;
    placeholder?: string;
  }>(),
  {
    class: "",
    compact: false,
    skillLabel: "写作助手",
    topics: () => ["人工智能", "产品设计", "开源生态", "远程协作"],
    defaultDeepSearch: true,
    defaultLoading: false,
    allowSpeech: true,
    placeholder: "补充更多要求（可选）…",
  },
);

const emit = defineEmits<{
  submit: [payload: SenderSubmitPayload];
  cancel: [];
  "update:deepSearch": [value: boolean];
  "update:recording": [value: boolean];
}>();

const skillOpen = ref(Boolean(props.skillLabel));
const topic = ref("");
const topicMenu = ref(false);
const wordCount = ref("800");
const draft = ref("");
const deepSearchUncontrolled = ref(props.defaultDeepSearch);
const loadingUncontrolled = ref(props.defaultLoading);
const recordingUncontrolled = ref(false);

const deepSearch = computed(() => props.deepSearch ?? deepSearchUncontrolled.value);
const loading = computed(() => props.loading ?? loadingUncontrolled.value);
const recording = computed(() => props.recording ?? recordingUncontrolled.value);

const canSend = computed(() => {
  if (loading.value) return true;
  return Boolean(topic.value.trim() || wordCount.value.trim() || draft.value.trim());
});

function setDeepSearch(value: boolean) {
  emit("update:deepSearch", value);
  if (props.deepSearch === undefined) deepSearchUncontrolled.value = value;
}

function setRecording(value: boolean) {
  emit("update:recording", value);
  if (props.recording === undefined) recordingUncontrolled.value = value;
}

function buildPayload(): SenderSubmitPayload {
  const parts = [
    skillOpen.value && props.skillLabel ? `【${props.skillLabel}】` : "",
    `请帮我写一篇关于${topic.value || "（主题）"}的文章。要求是${wordCount.value || "（字数）"}字。`,
    draft.value.trim(),
  ].filter(Boolean);
  return {
    topic: topic.value,
    wordCount: wordCount.value,
    draft: draft.value,
    deepSearch: deepSearch.value,
    message: parts.join("\n"),
  };
}

function handleSend() {
  if (loading.value) {
    emit("cancel");
    if (props.loading === undefined) loadingUncontrolled.value = false;
    return;
  }
  if (!canSend.value) return;
  emit("submit", buildPayload());
  if (props.loading === undefined) {
    loadingUncontrolled.value = true;
    window.setTimeout(() => {
      loadingUncontrolled.value = false;
    }, 1600);
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
}

function onWordCountInput(e: Event) {
  const value = (e.target as HTMLInputElement).value.replace(/[^\d]/g, "").slice(0, 5);
  wordCount.value = value;
}
</script>

<template>
  <div :class="['aui-sender', $props.class]" @click="topicMenu && (topicMenu = false)">
    <div :class="['aui-sender__body', compact ? 'aui-sender__body--compact' : '']">
      <div :class="['aui-sender__content', compact ? 'aui-sender__content--compact' : '']">
        <span v-if="skillOpen && skillLabel" class="aui-sender__skill">
          {{ skillLabel }}
          <button
            type="button"
            aria-label="关闭技能"
            class="aui-sender__skill-close"
            @click.stop="skillOpen = false"
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
            </svg>
          </button>
        </span>
        <span>请帮我写一篇关于</span>
        {{ " " }}
        <span class="aui-sender__slot-wrap">
          <button
            type="button"
            :class="['aui-sender__slot', topic ? '' : 'aui-sender__slot--empty']"
            @click.stop="topicMenu = !topicMenu"
          >
            <span class="aui-sender__slot-label">{{ topic || "请输入主题" }}</span>
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
              <path d="M7 10l5 5 5-5H7z" />
            </svg>
          </button>
          <div v-if="topicMenu" class="aui-sender__menu">
            <button
              v-for="item in topics"
              :key="item"
              type="button"
              class="aui-sender__menu-item"
              @click.stop="topic = item; topicMenu = false"
            >
              {{ item }}
            </button>
          </div>
        </span>
        {{ " " }}
        <span>的文章。要求是</span>
        {{ " " }}
        <input
          class="aui-sender__count"
          :value="wordCount"
          aria-label="字数"
          placeholder="字数"
          @input="onWordCountInput"
        />
        {{ " " }}
        <span>字。</span>
        <textarea
          v-if="!compact"
          v-model="draft"
          class="aui-sender__textarea"
          :placeholder="placeholder"
          rows="2"
          @keydown="onKeydown"
        />
      </div>
    </div>

    <div :class="['aui-sender__footer', compact ? 'aui-sender__footer--compact' : '']">
      <div class="aui-sender__tools">
        <button type="button" class="aui-sender__icon-btn" aria-label="添加附件">
          <svg viewBox="0 0 24 24" class="aui-sender__icon" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M21 12.5V8.2a5.2 5.2 0 0 0-10.4 0v9.1a3.4 3.4 0 0 0 6.8 0V9.4" stroke-linecap="round" />
          </svg>
        </button>
        <button
          type="button"
          class="aui-sender__chip"
          :class="{ 'aui-sender__chip--active': deepSearch }"
          :aria-label="deepSearch ? '深度搜索：开启' : '深度搜索：关闭'"
          :aria-pressed="deepSearch"
          @click="setDeepSearch(!deepSearch)"
        >
          <svg viewBox="0 0 24 24" class="aui-sender__icon" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="5" y="8" width="14" height="10" rx="2" />
            <path d="M12 8V5M9 13h.01M15 13h.01M9 17h6" stroke-linecap="round" />
          </svg>
          <span v-if="!compact">深度搜索：{{ deepSearch ? "开启" : "关闭" }}</span>
          <span v-else>深度</span>
        </button>
        <button type="button" class="aui-sender__chip" aria-label="功能应用">
          <svg viewBox="0 0 24 24" class="aui-sender__icon" fill="currentColor">
            <rect x="4" y="4" width="6" height="6" rx="1.2" />
            <rect x="14" y="4" width="6" height="6" rx="1.2" />
            <rect x="4" y="14" width="6" height="6" rx="1.2" />
            <rect x="14" y="14" width="6" height="6" rx="1.2" />
          </svg>
          <span v-if="!compact">功能应用</span>
        </button>
        <button type="button" class="aui-sender__chip" aria-label="文件引用">
          <svg viewBox="0 0 24 24" class="aui-sender__icon" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M7 3.5h6l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-8.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z" />
            <path d="M13 3.5V8h4.5" />
          </svg>
          <span v-if="!compact">文件引用</span>
        </button>
      </div>

      <div class="aui-sender__actions">
        <button
          v-if="allowSpeech"
          type="button"
          :class="['aui-sender__icon-btn', recording ? 'aui-sender__icon-btn--active' : '']"
          :aria-label="recording ? '停止语音' : '语音输入'"
          @click="setRecording(!recording)"
        >
          <svg viewBox="0 0 24 24" class="aui-sender__icon" fill="currentColor">
            <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
          </svg>
        </button>
        <button
          type="button"
          :aria-label="loading ? '停止生成' : '发送'"
          :disabled="!canSend && !loading"
          :class="['aui-sender__send', loading || canSend ? 'aui-sender__send--ready' : '']"
          @click="handleSend"
        >
          <span v-if="loading" class="aui-sender__stop" />
          <svg v-else viewBox="0 0 24 24" class="aui-sender__icon" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
