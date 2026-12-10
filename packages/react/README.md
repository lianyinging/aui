# @aui/react

面向 AI 智能体对话界面的 React UI 组件。

## Install

```bash
npm i @aui/react
```

## Usage

```tsx
import { ThinkingState, Sender, InputCabinPro, AgentRuns, CodeBlock } from "@aui/react";
import "@aui/react/styles.css";

export function Demo() {
  return (
    <>
      <ThinkingState label="思考中" />
      <AgentRuns />
      <CodeBlock language="typescript" code="const ok = true;" />
      <Sender onSubmit={(p) => console.log(p.message)} />
      <InputCabinPro onSubmit={(p) => console.log(p.message)} />
    </>
  );
}
```

## Components

| 分类 | 导出 |
|------|------|
| 思考 | `ThinkingState` · `ThinkingReasoning` · `Orb` / `Orbs` |
| 工具 | `AudioWaves` · `ImageGeneration` · `AgentRuns` |
| 文本 | `TextResponse` · `StreamingText` · `CodeBlock` · `InlineCitations` |
| 结构 | `TaskList` · `DataTable` |
| 交互 | `MessageActions` · `ReasoningEffort` · `SecureInput` · `VoiceChat` · `BotAvatar` / `BotAvatars` · `Sender` · `InputCabinPro` · `ApprovalCard` · `ContextMeter` |

## Peer dependencies

- `react` >= 18
- `react-dom` >= 18
