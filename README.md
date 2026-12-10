# AUI

**为 AI Chat 而生的界面组件。**

AUI（Agent UI）是一套面向智能体 / AI Chat 产品的开源组件库，按 **RICH** 交互范式组织：唤醒、表达、确认、反馈，并提供布局壳与会话容器，帮助你快速拼装完整对话界面。

支持 **React** 与 **Vue 3**，MIT 许可，可免费商用。

🌐 **在线文档站**：[https://lianyinging.github.io/aui/](https://lianyinging.github.io/aui/)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![pnpm](https://img.shields.io/badge/package%20manager-pnpm-orange.svg)](https://pnpm.io)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-222.svg)](https://lianyinging.github.io/aui/)

---

## 特性

- **RICH 落地**：按唤醒 / 表达 / 确认 / 反馈阶段归类，路径清晰
- **布局先行**：`ChatLayout`、`ChatPanel`、`AssistantDrawer` 直接拼全屏对话或侧边助手
- **输入仓能力**：`InputCabinPro` 支持附件、技能 chip、审批模式、模型选择与语音态
- **双端一致**：`@aui/react` / `@aui/vue` 同源能力，样式独立打包
- **文档站一体**：monorepo 内置 Next.js 官网与可交互演示

## 包结构

```text
/
  apps/www/           # Next.js 官方站与组件文档
  packages/react/     # @aui/react
  packages/vue/       # @aui/vue
  .changeset/         # 版本与发版
```

| 包 | 说明 |
|----|------|
| `@aui/react` | React 组件库 |
| `@aui/vue` | Vue 3 组件库 |
| `@aui/www` | 文档与演示站（私有应用包） |

## 安装

```bash
# React
npm i @aui/react
# 或
pnpm add @aui/react

# Vue 3
npm i @aui/vue
# 或
pnpm add @aui/vue
```

### React 示例

```tsx
import { ChatLayout, ChatPanel, Welcome, Prompts, InputCabinPro } from "@aui/react";
import "@aui/react/styles.css";

export function ChatPage() {
  return (
    <ChatLayout sidebar={/* <Conversations /> */ null}>
      <ChatPanel
        header="新对话"
        isEmpty
        empty={
          <>
            <Welcome title="你好，我是助手" />
            <Prompts layout="wrap" />
          </>
        }
        footer={<InputCabinPro compact coworkerLabel={null} />}
      />
    </ChatLayout>
  );
}
```

### Vue 示例

```vue
<script setup>
import { ThinkingState, Sender } from "@aui/vue";
import "@aui/vue/styles.css";
</script>

<template>
  <ThinkingState label="思考中" />
  <Sender @submit="onSubmit" />
</template>
```

## 组件分类（节选）

| 分类 | 代表组件 |
|------|----------|
| 布局 | `AuiProvider`、`ChatLayout`、`ChatPanel`、`AssistantDrawer` |
| 会话容器 | `Bubble`、`Conversations` |
| 唤醒 | `Welcome`、`Prompts`、`Orbs`、`AiBotAvatar` |
| 表达 | `InputCabinPro`、`Sender`、`VoiceChat`、`SecureInput` |
| 确认 | `ThinkingReasoning`、`AgentRuns`、`ApprovalCard` |
| 反馈 | `MessageActions`、`CodeBlock`、`TaskList`、`DataTable` |

完整列表与演示见文档站（本地 `pnpm dev`）。

## 本地开发

要求：Node.js ≥ 18，pnpm ≥ 9。

```bash
pnpm install
pnpm build:react
pnpm build:vue
pnpm dev
```

官网默认：http://localhost:3000

### 常用脚本

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动文档站 |
| `pnpm build:react` | 构建 `@aui/react` |
| `pnpm build:vue` | 构建 `@aui/vue` |
| `pnpm build` | 构建组件库 + 文档站 |
| `pnpm lint` | 全仓类型 / lint 检查 |
| `pnpm changeset` | 创建变更集 |
| `pnpm release` | 构建并发布（需 npm 登录） |

## 设计理念

AUI 沿着 **RICH**（Role / Intention / Conversation / Hybrid UI）把智能体界面拆成可安装积木：

1. **唤醒** — 角色可见、能力可感知  
2. **表达** — 用户意图进入系统  
3. **确认** — 过程透明、关键动作可审批  
4. **反馈** — 结果可读、可操作、可继续  

布局组件负责把积木装进全屏对话、侧栏助手或嵌入场景。

## License

[MIT](./LICENSE) © AUI
