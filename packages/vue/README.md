# @aui/vue

面向 AI 智能体对话界面的 Vue 3 UI 组件。与 `@aui/react` API 对齐。

## Install

```bash
npm i @aui/vue
```

## Usage

```vue
<script setup lang="ts">
import { ThinkingState, Sender } from "@aui/vue";
import "@aui/vue/styles.css";
</script>

<template>
  <ThinkingState label="思考中" />
  <Sender @submit="(p) => console.log(p.message)" />
</template>
```

## Peer dependencies

- `vue` ^3.4
