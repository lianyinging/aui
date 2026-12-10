import { ALL_COMPONENTS } from "./components";
import { LIBRARY_DOCS } from "./docs";

export type ApiRow = {
  name: string;
  description: string;
  type: string;
  defaultValue?: string;
  version?: string;
};

export type ApiTable = {
  title: string;
  rows: ApiRow[];
};

export type GuideDemoMeta = {
  id: string;
  title: string;
  description: string;
  code: string;
};

export type GuidePageMeta = {
  slug: string;
  title: string;
  subtitle: string;
  importName: string;
  whenToUse: string[];
  /** 不想用组件库时，可复制给 AI 工具的生成提示词 */
  aiPrompt: string;
  demos: GuideDemoMeta[];
  api: ApiTable[];
};

export function buildAiPrompt(input: {
  enName: string;
  name: string;
  subtitle: string;
  whenToUse: string[];
  category?: string;
  features?: string[];
}): string {
  const lines = [
    `请帮我实现一个「${input.enName}（${input.name}）」界面组件，用于 AI Chat / 智能体产品。`,
    "",
    "组件定位：",
    `- ${input.subtitle}`,
  ];
  if (input.category) lines.push(`- 所属阶段：${input.category}`);
  if (input.features?.length) {
    lines.push("", "核心交互 / 结构（必须包含）：", ...input.features.map((f) => `- ${f}`));
  }
  lines.push(
    "",
    "使用场景：",
    ...input.whenToUse.map((item) => `- ${item}`),
    "",
    "实现要求：",
    "- React + TypeScript，样式可用普通 CSS 或 CSS Modules",
    "- 视觉简洁，适合对话产品；避免过度装饰与重阴影",
    "- 支持浅色主题，颜色尽量用 CSS 变量，方便后续定制",
    "- 交互状态清晰（hover / active / disabled），必要控件补 aria-label",
    "- 输出完整可运行代码：组件、基础样式、一段最小用法示例",
    "- 不要依赖特定 UI 库；如需图标，用简洁 SVG 内联即可",
  );
  return lines.join("\n");
}

/** 各组件专属提示词：补足通用模板容易漏掉的关键交互细节 */
const AI_PROMPT_FEATURES: Record<string, string[]> = {
  bubble: [
    "支持左右 placement（start / end）、头像、header、footer",
    "footerPlacement：outer-start / outer-end / inner-start / inner-end",
    "variant（filled / outlined / shadow / bordered）与 shape（round / corner）",
    "loading 态（三点跳动或自定义 loadingRender）",
    "typing：打字机 / fade-in；streaming 光标态",
    "同时提供 Bubble.List（角色 roles、自动滚动）、Bubble.System、Bubble.Divider",
  ],
  "thinking-state": [
    "微光 / shimmer 文字动效，表达「正在思考」",
    "可自定义 label 文案",
    "轻量、非阻塞，适合流式回复开始前的等待态",
  ],
  "thinking-reasoning": [
    "可折叠块：默认展开或收起（defaultOpen）",
    "标题区显示 label + durationLabel（如「已思考 5 秒」）",
    "展开后渲染 children 推理细节 / 工具调用时间线",
    "折叠后仅保留摘要行，交互清晰",
  ],
  orbs: [
    "提供单颗 Orb 与成组 Orbs",
    "多种 variant 动效：dots / ring / bars / orbit / radar 等",
    "尺寸紧凑，适合放在输入框或状态栏旁",
  ],
  "audio-waves": [
    "多柱波形动画；active 控制播放 / 暂停",
    "可自定义 heights 形成疏密不同的波形",
    "适合语音录制或通话中的音量可视化",
  ],
  "image-generation": [
    "图像生成中的占位卡片：骨架 / 进度感",
    "可自定义状态文案 label 与尺寸标签 sizeLabel（如 1024×1024）",
  ],
  "agent-runs": [
    "多步骤列表：status 为 done / running / pending",
    "running 有进行中指示；done 有完成标记",
    "适合工具链 / Agent 执行进度展示",
  ],
  "text-response": [
    "助手回复正文排版：舒适行高与段落间距",
    "统一行内 code 样式",
    "支持 children 自定义内容",
  ],
  "streaming-text": [
    "流式输出文本；showCursor 控制闪烁光标",
    "生成中显示光标，完成后可关闭光标",
  ],
  "code-block": [
    "顶部语言标签（language）",
    "一键复制代码按钮与复制成功反馈",
    "等宽字体代码区，支持多语言示例",
  ],
  "inline-citations": [
    "正文内 CitationMark 上标引用",
    "底部紧凑来源列表（sources：id + label）",
    "上标与来源可对应高亮 / 跳转感知",
  ],
  "task-list": [
    "待办项 status：done / running / pending",
    "可选 title（如「本次任务」「发布清单」）",
    "checklist 视觉：完成划线或勾选，进行中有动效",
  ],
  "data-table": [
    "轻量表格：columns + rows",
    "适合模型对比、结构化结果，而非重型数据网格",
    "表头与单元格对齐清晰，支持数字 / 文本混排",
  ],
  "message-actions": [
    "默认 footnote 样式：左侧图标按钮（复制 / 赞 / 踩），右侧 meta 脚注（耗时、时间）",
    "按 action id 映射内置图标；支持自定义 actions 与 icon",
    "meta 项支持纯文本或可点击链接",
    "可选 variant=\"pill\" 胶囊文字按钮样式",
  ],
  "reasoning-effort": [
    "三段切换：low / medium / high",
    "支持受控 / 非受控；清晰选中态",
    "适合放在输入区旁调节推理深度",
  ],
  "secure-input": [
    "默认遮罩显示敏感值（API Key / Token）",
    "眼睛按钮切换显隐",
    "支持受控 value / onChange 与 placeholder",
  ],
  "voice-chat": [
    "语音通话式大按钮 / 状态区",
    "listening 聆听中 vs 空闲态，支持受控切换",
    "状态变化有明确视觉反馈",
  ],
  "ai-bot-avatar": [
    "单颗 BotAvatar：可传 glyph / 装饰",
    "成组 BotAvatars 展示多种风格",
    "适合对话列表或气泡旁的智能体标识",
  ],
  "ai-agent-input": [
    "技能芯片（可开关）+ 词槽（主题下拉、字数等）",
    "深度搜索等开关、附件 / 语音入口",
    "草稿输入区；loading 时发送变停止并触发 onCancel",
    "compact 紧凑布局",
  ],
  "input-cabin-pro": [
    "草稿区行内 Chip（重点）：`/` 技能 chip、`@` 文件/提及 chip，与文字混排，可删除",
    "不要把 skill/file chip 单独做成草稿外的一行工具条",
    "底部工具栏：添加附件、审批模式（仅讨论/询问审批/自动审批/跳过审批，菜单向上展开）、同事标签、模型选择、语音波形、发送/停止",
    "`/` 与 `@` 弹出列表浮在输入仓上方，支持键盘选择",
  ],
  "approval-card": [
    "卡片展示敏感操作标题与描述",
    "明确「批准」「拒绝」两个操作，回调清晰",
    "适合写文件、执行命令前的人工确认",
  ],
  "context-meter": [
    "展示上下文占用比例（进度条或仪表）",
    "显示 used / total 文案（如 136k / 200k tokens）",
    "低 / 中 / 高占用有区分度",
  ],
  welcome: [
    "空态欢迎区：icon + title + description",
    "可选 extra 放置操作按钮 / 链接",
    "variant：default / compact 两种密度",
    "适合新会话第一屏，建立智能体角色印象",
  ],
  prompts: [
    "可点击提示词卡片：label + 可选 description / icon",
    "layout：grid 网格 / list 纵向 / wrap 芯片换行",
    "onItemClick 回填到输入框或直接发起对话",
    "支持 disabled 单项禁用",
  ],
  conversations: [
    "多会话列表：label、摘要、时间戳、未读角标",
    "activeKey / defaultActiveKey + onActiveChange",
    "支持 group 分组（如「归档」）",
    "空态 emptyText；激活态清晰可辨",
  ],
  "aui-provider": [
    "包裹应用根节点，注入 CSS 变量主题",
    "density：comfortable / compact，影响布局间距",
    "theme 可覆盖 accent、bg、border、text 等 token",
    "导出 useAui 读取当前密度与主题",
  ],
  "chat-layout": [
    "左右分栏：sidebar + main",
    "sidebarPlacement：start / end；sidebarWidth 可调",
    "fill 撑满高度；bordered 外边框",
    "移动端自动改为上下堆叠",
  ],
  "chat-panel": [
    "三区结构：header / body / footer",
    "footer 固定底部放输入组件",
    "empty + isEmpty 切换欢迎空态与消息流",
    "body 可滚动，适配 Bubble.List",
  ],
  "assistant-drawer": [
    "固定定位抽屉：open / onClose",
    "placement start / end；可调 width",
    "header（标题+关闭）/ body / footer（输入）",
    "遮罩、Esc 关闭；适合侧边助手场景",
  ],
};

const css = `import "@aui/react/styles.css";`;

function apiFromDocs(slug: string, title: string): ApiTable[] {
  const doc = LIBRARY_DOCS[slug];
  if (!doc) {
    return [
      {
        title,
        rows: [{ name: "className", description: "附加到根元素的 class。", type: "string" }],
      },
    ];
  }
  return [
    {
      title: doc.importName.split(" / ")[0]!.trim(),
      rows: doc.props.map((p) => ({
        name: p.name,
        description: p.description,
        type: p.type,
        defaultValue: p.defaultValue,
      })),
    },
  ];
}

function demo(
  id: string,
  title: string,
  description: string,
  code: string,
): GuideDemoMeta {
  return { id, title, description, code };
}

const BUBBLE_GUIDE = {
  slug: "bubble",
  title: "Bubble 对话气泡",
  subtitle: "用于聊天的气泡组件。",
  importName: "Bubble",
  whenToUse: [
    "需要展示用户与助手的对话消息时。",
    "需要区分左右对齐、头像、加载中与流式输出时。",
    "需要系统提示、时间分隔或气泡列表滚动时。",
  ],
  demos: [
    demo(
      "basic",
      "基本",
      "基础用法，支持头部、头像、底部操作与打字动画。",
      `import { Bubble, MessageActions } from "@aui/react";\n${css}\n\nconst text = \`Hello World\\nNext line\\nTab\\tindent\`;\n\nexport function Demo() {\n  return (\n    <Bubble\n      content={text}\n      typing={{ effect: "fade-in" }}\n      header={<strong>AUI</strong>}\n      avatar={<span>AI</span>}\n      footer={<MessageActions />}\n    />\n  );\n}`,
    ),
    demo(
      "loading",
      "加载中",
      "通过 loading 属性控制加载状态。",
      `import { useState } from "react";\nimport { Bubble } from "@aui/react";\n\nexport function Demo() {\n  const [loading, setLoading] = useState(true);\n  return (\n    <>\n      <Bubble loading={loading} content="hello world !" />\n      <label>\n        Loading:{" "}\n        <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />\n      </label>\n    </>\n  );\n}`,
    ),
    demo(
      "variant-shape",
      "变体和形状",
      "通过 variant 设置样式变体，通过 shape 设置气泡形状。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble content="filled - default" />\n      <Bubble content="filled - round" shape="round" />\n      <Bubble content="outlined" variant="outlined" />\n      <Bubble content="shadow - corner" variant="shadow" shape="corner" />\n      <Bubble content="borderless" variant="borderless" />\n    </>\n  );\n}`,
    ),
    demo(
      "placement",
      "头像和位置",
      "通过 avatar 设置头像，通过 placement 设置左右位置。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble content="align left" avatar={<span>U</span>} />\n      <Bubble content="align right" placement="end" avatar={<span>U</span>} />\n    </>\n  );\n}`,
    ),
    demo(
      "header",
      "头部",
      "通过 header 属性设置气泡的头部。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble content="align left" header="header" avatar={<span>U</span>} />\n      <Bubble content="align right" placement="end" header="header" avatar={<span>U</span>} />\n    </>\n  );\n}`,
    ),
    demo(
      "footer",
      "底部和位置",
      "通过 footer 与 footerPlacement 控制底部内容位置。",
      `import { Bubble, MessageActions } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble content="outer footer" footer={<MessageActions />} />\n      <Bubble content="inner footer" placement="end" footerPlacement="inner-end" footer={<MessageActions />} />\n    </>\n  );\n}`,
    ),
    demo(
      "system",
      "系统消息",
      "使用 Bubble.System 展示系统消息。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble.System content="Hello, this is a system message" />\n      <Bubble.System variant="outlined" content="outlined system" />\n    </>\n  );\n}`,
    ),
    demo(
      "divider",
      "分隔符",
      "使用 Bubble.Divider 添加分隔符。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Bubble content="message 1" />\n      <Bubble.Divider content="Solid" />\n      <Bubble content="message 2" />\n    </>\n  );\n}`,
    ),
    demo(
      "list",
      "气泡列表",
      "预设样式的气泡列表，支持 System 与 Divider 类型。",
      `import { Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Bubble.List\n      style={{ height: 360 }}\n      roles={{\n        ai: { placement: "start", variant: "borderless" },\n        user: { placement: "end" },\n      }}\n      items={[\n        { key: "s1", role: "system", content: "今天 14:20" },\n        { key: "u1", role: "user", content: "你好" },\n        { key: "a1", role: "ai", content: "你好，有什么可以帮你？" },\n      ]}\n    />\n  );\n}`,
    ),
  ],
  api: [
    {
      title: "Bubble",
      rows: [
        { name: "avatar", description: "展示头像", type: "ReactNode | (content, info) => ReactNode" },
        { name: "content", description: "聊天内容", type: "ContentType" },
        { name: "contentRender", description: "自定义渲染内容", type: "(content, info) => ReactNode" },
        { name: "editable", description: "是否可编辑", type: "boolean | EditableBubbleOption", defaultValue: "false" },
        { name: "extra", description: "额外内容", type: "ReactNode | (content, info) => ReactNode" },
        { name: "footer", description: "底部内容", type: "ReactNode | (content, info) => ReactNode" },
        {
          name: "footerPlacement",
          description: "底部位置",
          type: "`outer-start` | `outer-end` | `inner-start` | `inner-end`",
          defaultValue: "`outer-start`",
        },
        { name: "header", description: "头部内容", type: "ReactNode | (content, info) => ReactNode" },
        { name: "loading", description: "加载状态", type: "boolean", defaultValue: "false" },
        { name: "placement", description: "信息位置", type: "`start` | `end`", defaultValue: "`start`" },
        { name: "shape", description: "气泡形状", type: "`default` | `round` | `corner`", defaultValue: "`default`" },
        { name: "streaming", description: "是否流式传输", type: "boolean", defaultValue: "false" },
        { name: "typing", description: "打字动画配置", type: "boolean | BubbleAnimationOption", defaultValue: "false" },
        {
          name: "variant",
          description: "样式变体",
          type: "`filled` | `borderless` | `outlined` | `shadow`",
          defaultValue: "`filled`",
        },
        { name: "loadingRender", description: "自定义加载态", type: "() => ReactNode" },
        { name: "onTyping", description: "动画执行回调", type: "(rendererContent, currentContent) => void" },
        { name: "onTypingComplete", description: "动画结束回调", type: "(content?) => void" },
      ],
    },
    {
      title: "BubbleAnimationOption",
      rows: [
        { name: "effect", description: "动画效果", type: "`typing` | `fade-in`", defaultValue: "`fade-in`" },
        { name: "step", description: "步进单位", type: "number | [number, number]", defaultValue: "6" },
        { name: "interval", description: "触发间隔", type: "number", defaultValue: "100" },
        { name: "keepPrefix", description: "保留公共前缀", type: "boolean", defaultValue: "true" },
      ],
    },
    {
      title: "Bubble.System",
      rows: [
        { name: "content", description: "系统消息内容", type: "ReactNode" },
        {
          name: "variant",
          description: "样式变体",
          type: "`filled` | `borderless` | `outlined` | `shadow`",
          defaultValue: "`shadow`",
        },
        { name: "shape", description: "形状", type: "`default` | `round` | `corner`" },
      ],
    },
    {
      title: "Bubble.Divider",
      rows: [
        { name: "content", description: "分隔符内容", type: "ReactNode" },
        {
          name: "type",
          description: "分隔线样式",
          type: "`solid` | `dashed` | `dotted` | `plain`",
          defaultValue: "`solid`",
        },
      ],
    },
    {
      title: "Bubble.List",
      rows: [
        { name: "autoScroll", description: "自动滚动到最新", type: "boolean", defaultValue: "true" },
        { name: "items", description: "气泡数据列表", type: "BubbleItemType[]" },
        { name: "roles", description: "按 role 合并默认属性", type: "RoleType" },
        { name: "onScroll", description: "滚动回调", type: "(e) => void" },
      ],
    },
  ],
};

/** Per-component guide content (demos / whenToUse). API falls back to LIBRARY_DOCS. */
const GUIDE_DEFS: Record<
  string,
  Omit<GuidePageMeta, "slug" | "api" | "importName" | "aiPrompt"> & {
    api?: ApiTable[];
    importName?: string;
    aiPrompt?: string;
  }
> = {
  bubble: BUBBLE_GUIDE,
  "thinking-state": {
    title: "ThinkingState 思考状态",
    subtitle: "用微光文字提示智能体正在处理请求。",
    whenToUse: [
      "流式回复开始前需要等待态时。",
      "需要轻量、非阻塞地表达「正在思考」时。",
    ],
    demos: [
      demo("basic", "基本", "默认思考状态文案。", `import { ThinkingState } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <ThinkingState label="思考中" />;\n}`),
      demo("custom", "自定义文案", "通过 label 自定义提示文字。", `import { ThinkingState } from "@aui/react";\n\nexport function Demo() {\n  return <ThinkingState label="正在检索知识库…" />;\n}`),
    ],
  },
  "thinking-reasoning": {
    title: "ThinkingReasoning 思考 + 推理",
    subtitle: "可折叠的思考过程块，展示推理细节与耗时。",
    whenToUse: [
      "需要展示模型推理过程或工具调用时间线时。",
      "希望默认折叠、按需展开细节时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "展开态展示推理细节。",
        `import { ThinkingReasoning } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <ThinkingReasoning label="已思考" durationLabel="5 秒" defaultOpen>\n      <p>推理细节…</p>\n    </ThinkingReasoning>\n  );\n}`,
      ),
      demo(
        "collapsed",
        "折叠",
        "收起后仅展示摘要耗时。",
        `import { ThinkingReasoning } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ThinkingReasoning label="已思考" durationLabel="12 秒" defaultOpen={false}>\n      <p>折叠内容</p>\n    </ThinkingReasoning>\n  );\n}`,
      ),
      demo(
        "tool-timeline",
        "工具时间线",
        "在推理块中展示工具调用步骤。",
        `import { ThinkingReasoning } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ThinkingReasoning label="工具调用" durationLabel="3 秒" defaultOpen>\n      <ol>\n        <li>search_docs</li>\n        <li>read_file</li>\n      </ol>\n    </ThinkingReasoning>\n  );\n}`,
      ),
    ],
  },
  orbs: {
    title: "Orbs 状态光球",
    subtitle: "一组紧凑的活动指示器，表达智能体当前状态。",
    whenToUse: [
      "需要极简的活动指示时。",
      "在输入框、状态栏旁展示智能体忙碌态时。",
    ],
    demos: [
      demo("basic", "基本", "默认展示多组光球。", `import { Orbs } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <Orbs />;\n}`),
      demo(
        "variants",
        "变体",
        "通过 variant 切换不同动效。",
        `import { Orb } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <Orb variant="dots" />\n      <Orb variant="ring" />\n      <Orb variant="bars" />\n      <Orb variant="orbit" />\n    </>\n  );\n}`,
      ),
      demo("single", "单个", "单独使用某一种光球。", `import { Orb } from "@aui/react";\n\nexport function Demo() {\n  return <Orb variant="radar" />;\n}`),
    ],
  },
  "audio-waves": {
    title: "AudioWaves 音频波形",
    subtitle: "语音输入时的波形动效，可与麦克风开关搭配。",
    whenToUse: [
      "语音录制或通话中需要可视化音量时。",
      "需要静音 / 播放切换反馈时。",
    ],
    demos: [
      demo("basic", "基本", "默认播放中的波形。", `import { AudioWaves } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <AudioWaves active />;\n}`),
      demo("muted", "静音", "暂停动画。", `import { AudioWaves } from "@aui/react";\n\nexport function Demo() {\n  return <AudioWaves active={false} />;\n}`),
      demo("compact", "紧凑", "自定义柱高形成更紧凑的波形。", `import { AudioWaves } from "@aui/react";\n\nexport function Demo() {\n  return <AudioWaves active heights={[16, 22, 28, 20, 18, 26]} />;\n}`),
      demo(
        "toggle",
        "开关",
        "结合状态切换播放与暂停。",
        `import { useState } from "react";\nimport { AudioWaves } from "@aui/react";\n\nexport function Demo() {\n  const [active, setActive] = useState(true);\n  return (\n    <>\n      <AudioWaves active={active} />\n      <button onClick={() => setActive((v) => !v)}>切换</button>\n    </>\n  );\n}`,
      ),
    ],
  },
  "image-generation": {
    title: "ImageGeneration 图像处理",
    subtitle: "图像生成过程中的占位与进度展示。",
    whenToUse: [
      "图像生成 / 超分 / 重绘等待过程中。",
      "需要展示目标尺寸信息时。",
    ],
    demos: [
      demo("basic", "基本", "默认生成中占位。", `import { ImageGeneration } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <ImageGeneration />;\n}`),
      demo(
        "custom",
        "自定义文案",
        "自定义状态与尺寸标签。",
        `import { ImageGeneration } from "@aui/react";\n\nexport function Demo() {\n  return <ImageGeneration label="超分处理中…" sizeLabel="2048 × 2048" />;\n}`,
      ),
    ],
  },
  "agent-runs": {
    title: "AgentRuns 智能体运行",
    subtitle: "展示多步骤任务的执行进度与状态。",
    whenToUse: [
      "智能体执行多步工具链时。",
      "需要展示 done / running / pending 进度时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "混合完成、进行中与待处理步骤。",
        `import { AgentRuns } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <AgentRuns\n      steps={[\n        { label: "制定计划", status: "done" },\n        { label: "编辑文件", status: "running" },\n        { label: "运行测试", status: "pending" },\n      ]}\n    />\n  );\n}`,
      ),
      demo(
        "done",
        "全部完成",
        "全部步骤完成后的状态。",
        `import { AgentRuns } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <AgentRuns\n      steps={[\n        { label: "检索上下文", status: "done" },\n        { label: "生成补丁", status: "done" },\n      ]}\n    />\n  );\n}`,
      ),
      demo(
        "loading",
        "加载中",
        "仅有进行中步骤。",
        `import { AgentRuns } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <AgentRuns steps={[{ label: "连接工具", status: "running" }]} />\n  );\n}`,
      ),
    ],
  },
  "text-response": {
    title: "TextResponse 文本回复",
    subtitle: "标准助手回复的排版与行内代码样式。",
    whenToUse: ["展示非流式的助手回复正文时。", "需要统一行内代码样式时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "默认示例文案。",
        `import { TextResponse } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <TextResponse />;\n}`,
      ),
      demo(
        "custom",
        "自定义内容",
        "传入 children 自定义回复。",
        `import { TextResponse } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <TextResponse>\n      使用 <code>Bubble</code> 展示对话。\n    </TextResponse>\n  );\n}`,
      ),
    ],
  },
  "streaming-text": {
    title: "StreamingText 流式文本",
    subtitle: "打字机式流式输出与闪烁光标。",
    whenToUse: ["模型 token 流式输出时。", "需要光标提示「仍在生成」时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "带闪烁光标的流式文本。",
        `import { StreamingText } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <StreamingText showCursor>正在生成回答</StreamingText>;\n}`,
      ),
      demo(
        "no-cursor",
        "完成态",
        "关闭光标表示输出结束。",
        `import { StreamingText } from "@aui/react";\n\nexport function Demo() {\n  return <StreamingText showCursor={false}>流式输出已完成。</StreamingText>;\n}`,
      ),
    ],
  },
  "code-block": {
    title: "CodeBlock 代码块",
    subtitle: "带语言标签与一键复制的代码展示。",
    whenToUse: ["助手回复包含代码片段时。", "需要语言标签与复制操作时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "TypeScript 代码块。",
        `import { CodeBlock } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <CodeBlock language="typescript" code={"const x = 1;"} />;\n}`,
      ),
      demo(
        "python",
        "Python",
        "切换语言标签。",
        `import { CodeBlock } from "@aui/react";\n\nexport function Demo() {\n  return <CodeBlock language="python" code={"print('hi')"} />;\n}`,
      ),
      demo(
        "bash",
        "Bash",
        "安装命令示例。",
        `import { CodeBlock } from "@aui/react";\n\nexport function Demo() {\n  return <CodeBlock language="bash" code={"pnpm add @aui/react"} />;\n}`,
      ),
    ],
  },
  "inline-citations": {
    title: "InlineCitations 行内引用",
    subtitle: "上标引用标记与紧凑来源页脚。",
    whenToUse: ["回复需要标注资料来源时。", "希望正文内嵌上标、底部列出源时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "正文上标 + 来源列表。",
        `import { InlineCitations, CitationMark } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <InlineCitations sources={[{ id: 1, label: "RFC 7519" }]}>\n      JWT 应声明算法白名单<CitationMark index={1} />。\n    </InlineCitations>\n  );\n}`,
      ),
    ],
  },
  "task-list": {
    title: "TaskList 待办列表",
    subtitle: "智能体维护的待办：完成、进行中与待处理。",
    whenToUse: ["智能体拆解任务并跟踪进度时。", "需要 checklist 式结构化输出时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "混合状态待办。",
        `import { TaskList } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <TaskList\n      items={[\n        { label: "定位问题", status: "done" },\n        { label: "编写修复", status: "running" },\n        { label: "补充测试", status: "pending" },\n      ]}\n    />\n  );\n}`,
      ),
      demo(
        "checklist",
        "清单",
        "发布清单场景。",
        `import { TaskList } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <TaskList\n      title="发布清单"\n      items={[\n        { label: "更新 changelog", status: "done" },\n        { label: "推送标签", status: "pending" },\n      ]}\n    />\n  );\n}`,
      ),
    ],
  },
  "data-table": {
    title: "DataTable 数据表格",
    subtitle: "用于结构化对比与结果展示的表格。",
    whenToUse: ["助手返回结构化对比结果时。", "需要轻量表格而非 Markdown 时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "模型对比表示例。",
        `import { DataTable } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <DataTable\n      columns={["模型", "延迟", "价格"]}\n      rows={[["Flash", "180ms", "$"], ["Pro", "420ms", "$$"]]}\n    />\n  );\n}`,
      ),
    ],
  },
  "message-actions": {
    title: "MessageActions 消息操作",
    subtitle: "消息下方的图标脚注：复制、反馈，以及耗时等元信息。",
    whenToUse: ["消息下方需要快捷操作时。", "需要展示耗时、时间等脚注时。", "自定义操作集合时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "默认图标脚注：左侧复制 / 赞 / 踩，右侧耗时与时间。",
        `import { MessageActions } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <MessageActions\n      meta={[\n        { label: "30s" },\n        { label: "2:59" },\n      ]}\n      onAction={console.log}\n    />\n  );\n}`,
      ),
      demo(
        "custom",
        "自定义操作",
        "按 id 自动映射内置图标，也可自定义 actions。",
        `import { MessageActions } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <MessageActions\n      actions={[\n        { id: "copy", label: "复制" },\n        { id: "retry", label: "重试" },\n        { id: "edit", label: "编辑" },\n      ]}\n      meta={[{ label: "12s" }]}\n    />\n  );\n}`,
      ),
      demo(
        "pill",
        "胶囊文字",
        "保留旧版 pill 文字按钮样式。",
        `import { MessageActions } from "@aui/react";\n\nexport function Demo() {\n  return <MessageActions variant="pill" onAction={console.log} />;\n}`,
      ),
    ],
  },
  "reasoning-effort": {
    title: "ReasoningEffort 推理强度",
    subtitle: "低 / 中 / 高推理强度切换控件。",
    whenToUse: ["用户需要调节模型推理深度时。", "输入区旁放置强度选择时。"],
    demos: [
      demo("basic", "基本", "默认中等强度。", `import { ReasoningEffort } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <ReasoningEffort defaultValue="medium" />;\n}`),
      demo("low", "低强度", "快速响应场景。", `import { ReasoningEffort } from "@aui/react";\n\nexport function Demo() {\n  return <ReasoningEffort defaultValue="low" />;\n}`),
      demo("high", "高强度", "复杂推理场景。", `import { ReasoningEffort } from "@aui/react";\n\nexport function Demo() {\n  return <ReasoningEffort defaultValue="high" />;\n}`),
    ],
  },
  "secure-input": {
    title: "SecureInput 安全输入",
    subtitle: "用于密钥等敏感信息的安全输入框。",
    whenToUse: ["需要输入 API Key / Token 时。", "默认遮罩且可切换显隐时。"],
    demos: [
      demo("basic", "基本", "带默认遮罩值。", `import { SecureInput } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <SecureInput defaultValue="sk-••••••••••••" />;\n}`),
      demo("empty", "空状态", "自定义占位符。", `import { SecureInput } from "@aui/react";\n\nexport function Demo() {\n  return <SecureInput placeholder="粘贴 API Key" />;\n}`),
      demo(
        "controlled",
        "受控",
        "受控 value / onChange。",
        `import { useState } from "react";\nimport { SecureInput } from "@aui/react";\n\nexport function Demo() {\n  const [value, setValue] = useState("sk-demo");\n  return <SecureInput value={value} onChange={setValue} />;\n}`,
      ),
    ],
  },
  "voice-chat": {
    title: "VoiceChat 语音对话",
    subtitle: "语音通话式交互与聆听状态。",
    whenToUse: ["语音对话入口或通话状态展示时。", "需要聆听 / 空闲切换时。"],
    demos: [
      demo("basic", "基本", "默认聆听中。", `import { VoiceChat } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <VoiceChat defaultListening />;\n}`),
      demo("idle", "空闲", "非聆听态。", `import { VoiceChat } from "@aui/react";\n\nexport function Demo() {\n  return <VoiceChat defaultListening={false} />;\n}`),
      demo(
        "toggle",
        "开关",
        "受控切换聆听状态。",
        `import { useState } from "react";\nimport { VoiceChat } from "@aui/react";\n\nexport function Demo() {\n  const [listening, setListening] = useState(true);\n  return <VoiceChat listening={listening} onListeningChange={setListening} />;\n}`,
      ),
    ],
  },
  "ai-bot-avatar": {
    title: "BotAvatar AI 头像",
    subtitle: "多风格智能体头像标识。",
    whenToUse: ["对话列表或气泡旁需要智能体标识时。", "展示一组不同风格头像时。"],
    demos: [
      demo("basic", "基本", "默认头像组。", `import { BotAvatars } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <BotAvatars />;\n}`),
      demo("single", "单个", "单个头像。", `import { BotAvatar } from "@aui/react";\n\nexport function Demo() {\n  return <BotAvatar glyph="✦" />;\n}`),
      demo(
        "variants",
        "变体",
        "不同 glyph 组合。",
        `import { BotAvatar } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <>\n      <BotAvatar glyph="✦" />\n      <BotAvatar glyph="◎" />\n      <BotAvatar glyph="△" />\n    </>\n  );\n}`,
      ),
    ],
  },
  "ai-agent-input": {
    title: "Sender 智能体输入框",
    subtitle: "支持技能、词槽、开关与附件的对话输入。",
    whenToUse: [
      "需要带技能芯片与词槽的对话输入时。",
      "需要紧凑布局或生成中停止态时。",
    ],
    demos: [
      demo("basic", "基本", "完整输入框。", `import { Sender } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <Sender onSubmit={console.log} />;\n}`),
      demo("compact", "紧凑", "紧凑预览布局。", `import { Sender } from "@aui/react";\n\nexport function Demo() {\n  return <Sender compact />;\n}`),
      demo(
        "loading",
        "加载中",
        "生成中展示停止操作。",
        `import { useState } from "react";\nimport { Sender } from "@aui/react";\n\nexport function Demo() {\n  const [loading, setLoading] = useState(true);\n  return <Sender loading={loading} onCancel={() => setLoading(false)} />;\n}`,
      ),
    ],
  },
  "input-cabin-pro": {
    title: "InputCabinPro 输入仓",
    subtitle: "WorkBench 风格对话输入仓：附件、审批模式、模型选择、语音与发送停止。",
    whenToUse: [
      "桌面工作台式对话输入场景。",
      "需要附件、技能、审批模式与语音录制时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "默认输入仓。",
        `import { InputCabinPro } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <InputCabinPro onSubmit={console.log} />;\n}`,
      ),
      demo("compact", "紧凑", "隐藏扩展控件。", `import { InputCabinPro } from "@aui/react";\n\nexport function Demo() {\n  return <InputCabinPro compact />;\n}`),
      demo("recording", "语音中", "录音波形态。", `import { InputCabinPro } from "@aui/react";\n\nexport function Demo() {\n  return <InputCabinPro defaultRecording />;\n}`),
      demo(
        "running",
        "生成中",
        "加载 / 停止态。",
        `import { InputCabinPro } from "@aui/react";\n\nexport function Demo() {\n  return <InputCabinPro defaultLoading defaultValue="正在生成…" />;\n}`,
      ),
    ],
  },
  "approval-card": {
    title: "ApprovalCard 审批卡片",
    subtitle: "批准或拒绝智能体敏感操作的确认卡。",
    whenToUse: ["智能体请求写文件、执行命令等敏感操作时。", "需要明确的批准 / 拒绝入口时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "标准审批卡。",
        `import { ApprovalCard } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <ApprovalCard\n      title="允许写入 auth.ts？"\n      description="智能体请求修改身份校验相关文件。"\n      onApprove={() => {}}\n      onReject={() => {}}\n    />\n  );\n}`,
      ),
      demo(
        "danger",
        "高风险",
        "高风险操作确认。",
        `import { ApprovalCard } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ApprovalCard\n      title="允许执行 rm -rf dist？"\n      description="此操作不可撤销。"\n      onApprove={() => {}}\n      onReject={() => {}}\n    />\n  );\n}`,
      ),
    ],
  },
  "context-meter": {
    title: "ContextMeter 上下文用量",
    subtitle: "展示上下文窗口占用比例的仪表。",
    whenToUse: ["需要提示上下文占用时。", "输入区旁展示 token 用量时。"],
    demos: [
      demo(
        "basic",
        "基本",
        "中等占用。",
        `import { ContextMeter } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <ContextMeter value={68} usedLabel="136k" totalLabel="200k tokens" />;\n}`,
      ),
      demo("low", "低占用", "充裕状态。", `import { ContextMeter } from "@aui/react";\n\nexport function Demo() {\n  return <ContextMeter value={18} usedLabel="36k" totalLabel="200k tokens" />;\n}`),
      demo("high", "高占用", "接近上限。", `import { ContextMeter } from "@aui/react";\n\nexport function Demo() {\n  return <ContextMeter value={92} usedLabel="184k" totalLabel="200k tokens" />;\n}`),
    ],
  },
  welcome: {
    title: "Welcome 欢迎态",
    subtitle: "空态欢迎区：标题、说明与可选操作，建立智能体第一印象。",
    whenToUse: [
      "新会话或空对话需要欢迎引导时。",
      "需要展示智能体角色名称与能力说明时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "图标、标题与说明。",
        `import { Welcome } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <Welcome\n      icon="✦"\n      title="你好，我是 AUI 助手"\n      description="可以从下方提示开始，或直接输入你想做的事。"\n    />\n  );\n}`,
      ),
      demo(
        "extra",
        "附加操作",
        "通过 extra 放置操作按钮。",
        `import { Welcome } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Welcome\n      icon="◇"\n      title="开始一段新对话"\n      description="选择场景，或直接描述你的目标。"\n      extra={\n        <button type="button" style={{ fontSize: 13, padding: "6px 12px", borderRadius: 8, border: "1px solid #e6e8ec", background: "#fff" }}>\n          查看能力\n        </button>\n      }\n    />\n  );\n}`,
      ),
      demo(
        "compact",
        "紧凑",
        "更适合侧栏或窄栏空态。",
        `import { Welcome } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Welcome\n      variant="compact"\n      icon="○"\n      title="有什么可以帮你？"\n      description="试试下方提示词，或直接提问。"\n    />\n  );\n}`,
      ),
    ],
  },
  prompts: {
    title: "Prompts 提示词",
    subtitle: "可点击的提示词卡片 / 芯片，引导用户快速发起意图。",
    whenToUse: [
      "欢迎态下方需要快捷意图入口时。",
      "希望降低冷启动、提供可点击示例提问时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "默认网格布局。",
        `import { Prompts } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <Prompts title="试试这些" onItemClick={(item) => console.log(item.label)} />;\n}`,
      ),
      demo(
        "list",
        "列表",
        "纵向列表，适合窄栏。",
        `import { Prompts } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Prompts\n      layout="list"\n      items={[\n        { key: "1", label: "总结这段文档", description: "提炼要点与待办", icon: "✦" },\n        { key: "2", label: "生成测试用例", description: "覆盖边界与异常", icon: "◇" },\n      ]}\n    />\n  );\n}`,
      ),
      demo(
        "wrap",
        "芯片",
        "紧凑芯片换行。",
        `import { Prompts } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Prompts\n      layout="wrap"\n      items={[\n        { key: "a", label: "写周报", icon: "✧" },\n        { key: "b", label: "解释概念", icon: "○" },\n        { key: "c", label: "找 bug", icon: "◇" },\n      ]}\n    />\n  );\n}`,
      ),
      demo(
        "with-welcome",
        "配合欢迎态",
        "与 Welcome 组合的常见空态。",
        `import { Welcome, Prompts } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>\n      <Welcome icon="✦" title="你好" description="选一个提示开始。" />\n      <Prompts layout="wrap" items={[{ key: "1", label: "拆解任务" }, { key: "2", label: "审查代码" }]} />\n    </div>\n  );\n}`,
      ),
    ],
  },
  conversations: {
    title: "Conversations 会话列表",
    subtitle: "多会话切换列表：标题、摘要、激活态与未读提示。",
    whenToUse: [
      "产品支持多会话切换时。",
      "需要在侧栏展示历史对话与未读时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "默认会话列表与激活态。",
        `import { Conversations } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <Conversations defaultActiveKey="c1" onActiveChange={console.log} />;\n}`,
      ),
      demo(
        "controlled",
        "受控",
        "由外部状态控制当前会话。",
        `import { useState } from "react";\nimport { Conversations } from "@aui/react";\n\nexport function Demo() {\n  const [active, setActive] = useState("c2");\n  return <Conversations activeKey={active} onActiveChange={setActive} />;\n}`,
      ),
      demo(
        "grouped",
        "分组",
        "通过 group 区分归档等分组。",
        `import { Conversations } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <Conversations\n      items={[\n        { key: "a", label: "当前项目", description: "组件目录细化", timestamp: "刚刚", unread: true },\n        { key: "b", label: "旧方案备份", description: "已归档讨论", timestamp: "上月", group: "归档" },\n      ]}\n    />\n  );\n}`,
      ),
    ],
  },
  "aui-provider": {
    title: "AuiProvider 全局配置",
    subtitle: "提供主题 token、密度与全局上下文，包裹应用根节点。",
    whenToUse: [
      "需要统一主题色或布局密度时。",
      "希望子组件通过 useAui 读取配置时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "默认舒适密度。",
        `import { AuiProvider, Welcome } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <AuiProvider>\n      <Welcome title="默认主题" description="comfortable 密度。" />\n    </AuiProvider>\n  );\n}`,
      ),
      demo(
        "theme",
        "自定义主题",
        "覆盖 accent 等 token。",
        `import { AuiProvider, Welcome } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <AuiProvider density="compact" theme={{ accent: "#0f766e", accentSoft: "#ecfdf5" }}>\n      <Welcome title="青绿主题" description="compact 密度。" />\n    </AuiProvider>\n  );\n}`,
      ),
    ],
  },
  "chat-layout": {
    title: "ChatLayout 聊天布局",
    subtitle: "左会话列表 + 右主对话区的全页布局壳。",
    whenToUse: [
      "搭建全屏多会话聊天页时。",
      "需要侧栏与主区稳定分栏时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "侧栏会话 + 主区。",
        `import { ChatLayout, Conversations, ChatPanel, Bubble } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <ChatLayout style={{ height: 420 }} sidebar={<Conversations />}>\n      <ChatPanel header="产品需求澄清" footer={<span style={{ fontSize: 12, color: "#a1a1a1" }}>输入区</span>}>\n        <Bubble content="先把布局壳接上。" avatar={<span>AI</span>} />\n      </ChatPanel>\n    </ChatLayout>\n  );\n}`,
      ),
      demo(
        "sidebar-end",
        "侧栏靠右",
        "sidebarPlacement 为 end。",
        `import { ChatLayout, Conversations, ChatPanel } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ChatLayout style={{ height: 360 }} sidebarPlacement="end" sidebar={<Conversations />}>\n      <ChatPanel header="主区在左">内容</ChatPanel>\n    </ChatLayout>\n  );\n}`,
      ),
      demo(
        "width",
        "自定义宽度",
        "调整 sidebarWidth。",
        `import { ChatLayout, Conversations, ChatPanel } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ChatLayout style={{ height: 360 }} sidebarWidth={200} sidebar={<Conversations />}>\n      <ChatPanel header="窄侧栏">内容</ChatPanel>\n    </ChatLayout>\n  );\n}`,
      ),
    ],
  },
  "chat-panel": {
    title: "ChatPanel 对话主区",
    subtitle: "上标题、中消息滚动、下输入固定；支持空态欢迎区。",
    whenToUse: [
      "主对话列需要固定输入与可滚动消息时。",
      "新会话空态展示 Welcome / Prompts 时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "消息 + 底部输入占位。",
        `import { ChatPanel, Bubble, InputCabinPro } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <ChatPanel\n      style={{ height: 420 }}\n      header="全屏对话"\n      footer={<InputCabinPro compact coworkerLabel={null} />}\n    >\n      <Bubble content="底部输入会固定，消息区可滚动。" avatar={<span>AI</span>} />\n    </ChatPanel>\n  );\n}`,
      ),
      demo(
        "empty",
        "空态",
        "Welcome + Prompts。",
        `import { ChatPanel, Welcome, Prompts, InputCabinPro } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ChatPanel\n      style={{ height: 420 }}\n      header="新对话"\n      isEmpty\n      empty={\n        <>\n          <Welcome />\n          <Prompts layout="wrap" />\n        </>\n      }\n      footer={<InputCabinPro compact coworkerLabel={null} />}\n    />\n  );\n}`,
      ),
      demo(
        "with-list",
        "气泡列表",
        "接入 Bubble.List。",
        `import { ChatPanel, Bubble, InputCabinPro } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <ChatPanel\n      style={{ height: 420 }}\n      header="会话"\n      footer={<InputCabinPro compact coworkerLabel={null} />}\n    >\n      <Bubble.List\n        style={{ height: "100%" }}\n        roles={{\n          ai: { placement: "start", avatar: <span>AI</span> },\n          user: { placement: "end", avatar: <span>U</span> },\n        }}\n        items={[\n          { key: "u1", role: "user", content: "帮我搭聊天页" },\n          { key: "a1", role: "ai", content: "用 ChatLayout + ChatPanel 即可。" },\n        ]}\n      />\n    </ChatPanel>\n  );\n}`,
      ),
    ],
  },
  "assistant-drawer": {
    title: "AssistantDrawer 侧边助手",
    subtitle: "嵌在业务页旁的抽屉式助手壳：标题、消息区与底部输入。",
    whenToUse: [
      "业务页需要侧边唤起助手时。",
      "希望助手不打断主内容阅读时。",
    ],
    demos: [
      demo(
        "basic",
        "基本",
        "展开的侧边助手。",
        `import { AssistantDrawer, Bubble, InputCabinPro } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return (\n    <div style={{ position: "relative", height: 420, border: "1px dashed #e6e8ec", borderRadius: 12, overflow: "hidden" }}>\n      <div style={{ padding: 16, color: "#a1a1a1", fontSize: 13 }}>工作台内容…</div>\n      <AssistantDrawer\n        open\n        mask={false}\n        style={{ position: "absolute" }}\n        title="AUI 助手"\n        description="边看内容边对话"\n        footer={<InputCabinPro compact coworkerLabel={null} />}\n      >\n        <Bubble content="指出这段实现的风险点。" avatar={<span>AI</span>} />\n      </AssistantDrawer>\n    </div>\n  );\n}`,
      ),
      demo(
        "controlled",
        "开关",
        "受控 open。",
        `import { useState } from "react";\nimport { AssistantDrawer, Bubble } from "@aui/react";\n\nexport function Demo() {\n  const [open, setOpen] = useState(true);\n  return (\n    <div style={{ position: "relative", height: 360, border: "1px dashed #e6e8ec", borderRadius: 12, overflow: "hidden" }}>\n      <button type="button" onClick={() => setOpen(true)} style={{ margin: 16 }}>打开助手</button>\n      <AssistantDrawer open={open} onClose={() => setOpen(false)} mask={false} style={{ position: "absolute" }} title="助手">\n        <Bubble content="你好" avatar={<span>AI</span>} />\n      </AssistantDrawer>\n    </div>\n  );\n}`,
      ),
      demo(
        "start",
        "左侧抽屉",
        "placement 为 start。",
        `import { AssistantDrawer, Bubble } from "@aui/react";\n\nexport function Demo() {\n  return (\n    <div style={{ position: "relative", height: 360, border: "1px dashed #e6e8ec", borderRadius: 12, overflow: "hidden" }}>\n      <AssistantDrawer open mask={false} placement="start" style={{ position: "absolute" }} title="左侧助手">\n        <Bubble content="从左侧滑出。" avatar={<span>AI</span>} />\n      </AssistantDrawer>\n    </div>\n  );\n}`,
      ),
    ],
  },
};

function buildGuidePages(): Record<string, GuidePageMeta> {
  const pages: Record<string, GuidePageMeta> = {};

  for (const component of ALL_COMPONENTS) {
    const def = GUIDE_DEFS[component.slug];
    const lib = LIBRARY_DOCS[component.slug];
    const importName =
      def?.importName ??
      lib?.importName.split(" / ")[0]?.trim() ??
      component.name;

    if (def) {
      pages[component.slug] = {
        slug: component.slug,
        title: def.title,
        subtitle: def.subtitle,
        importName,
        whenToUse: def.whenToUse,
        aiPrompt:
          def.aiPrompt ??
          buildAiPrompt({
            enName: component.enName,
            name: component.name,
            subtitle: def.subtitle,
            whenToUse: def.whenToUse,
            category: component.category,
            features: AI_PROMPT_FEATURES[component.slug],
          }),
        demos: def.demos,
        api: def.api ?? apiFromDocs(component.slug, importName),
      };
      continue;
    }

    const fallbackWhenToUse = [
      `需要「${component.name}」能力时。`,
      "在智能体对话界面中复用该模块时。",
    ];
    const fallbackSubtitle = component.description.replace(/可通过.+$/, "").trim();

    // Fallback for any catalog component missing a hand-written guide
    pages[component.slug] = {
      slug: component.slug,
      title: `${importName} ${component.name}`,
      subtitle: fallbackSubtitle,
      importName,
      whenToUse: fallbackWhenToUse,
      aiPrompt: buildAiPrompt({
        enName: component.enName,
        name: component.name,
        subtitle: fallbackSubtitle,
        whenToUse: fallbackWhenToUse,
        category: component.category,
        features: AI_PROMPT_FEATURES[component.slug],
      }),
      demos: [
        demo(
          "basic",
          "基本",
          "基础用法。",
          lib?.code ??
            `import { ${importName} } from "@aui/react";\n${css}\n\nexport function Demo() {\n  return <${importName} />;\n}`,
        ),
      ],
      api: apiFromDocs(component.slug, importName),
    };
  }

  return pages;
}

export const GUIDE_PAGES = buildGuidePages();

export function getGuidePage(slug: string) {
  return GUIDE_PAGES[slug];
}

export function isGuidePage(slug: string) {
  return Boolean(GUIDE_PAGES[slug]);
}
