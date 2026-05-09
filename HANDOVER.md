# Whacka Idea-to-Wheels Copilot — 项目交接说明

> 面试前快速复习用。读完这篇，你能跟面试官把整个项目讲清楚。

---

## 1. 项目定位：解决什么问题

**一句话：把模糊的产品想法变成可执行的构建计划。**

传统 AI App Builder 的问题不是「没有轮子」，而是「不知道用什么轮子、按什么顺序拼」。这个 Demo 展示的是：

> **产品经理视角的分析 → 技术选型 → 可执行的构建 Prompt → 边界意识（不做什么）**

面向的受众：
- **AI 产品创业者** — 快速验证想法
- **投实习的学生** — 展示产品思维 + 技术执行力
- **面试官** — 看你能不能把模糊想法拆成 MVP

---

## 2. 用户使用流程

```
① 打开页面 → 看到 Hero + 输入框 + 5 个预置案例卡片

② 两种方式触发分析：
   ├─ 在输入框打一段产品想法 → 点 Analyze
   └─ 直接点一个预置案例卡片

③ 加载动画（500~800ms）

④ 展示分析结果（7 个模块）：
   用户画像 → 核心痛点 → MVP 功能 → 不做什么
   → 推荐轮子 → 验证指标 → 风险

⑤ 底部出现「Whacka 构建 Prompt」
   ├─ 可复制到剪贴板
   ├─ 可点击在 Whacka 中打开
   └─ 可展开查看完整内容

⑥ 再往下是「Why This Matters」产品洞察（4 条）
```

---

## 3. 页面结构（从上到下）

```
┌─────────────────────────────────────┐
│ Header（Logo + 导航）                │
├─────────────────────────────────────┤
│ Hero + 输入框                        │
│ 预置案例卡片（5 个）                   │
├─────────────────────────────────────┤
│ 分隔线                              │
├─────────────────────────────────────┤
│ 分析结果（7 个模块卡片）               │
│   🎯 用户画像                        │
│   💔 核心痛点                        │
│   🛠️ MVP 功能                        │
│   🚫 不做什么                         │
│   🧩 推荐轮子/组件                    │
│   📊 关键验证指标                     │
│   ⚠️ 风险与注意事项                    │
├─────────────────────────────────────┤
│ ⚡ Whacka 构建 Prompt                │
│   （复制 / 展开 / 在Whacka中打开）     │
├─────────────────────────────────────┤
│ 💡 Why This Matters（4 条产品洞察）   │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

---

## 4. 核心组件说明

### 组件树

```
App.tsx（状态管理中心）
├── Header.tsx          — 顶栏（Logo + 导航）
├── IdeaInput.tsx       — 输入区 + 预置案例
├── AnalysisResult.tsx  — 7 个分析模块的渲染
├── WhackaPrompt.tsx    — 可复制/展开的 Prompt
├── ProductInsight.tsx  — 底部产品洞察
└── Footer.tsx          — 页脚
```

### 各组件职责

| 组件 | 关键 props | 职责 |
|:-----|:----------|:-----|
| **App.tsx** | — | 状态管理：持有 `analysisResult`、`whackaPrompt`、`isLoading`、`hasResult` |
| **Header** | 无 | 纯展示，品牌标识 + 导航链接 |
| **IdeaInput** | `presets`, `onAnalyze`, `onPresetSelect`, `isLoading` | 文本输入框 + 表单提交 + 5 个预设卡片网格 |
| **AnalysisResult** | `result: AnalysisResult`, `isLoading` | 7 个分析模块卡片，每个模块用 `<Section>` 子组件渲染。支持 loading skeleton |
| **WhackaPrompt** | `prompt: string`, `title: string` | 代码块展示 + 复制按钮 + 展开/收起 + "在 Whacka 中打开"按钮 |
| **ProductInsight** | `insights: Insight[]` | 2×2 网格展示 4 条产品理念 |
| **Footer** | 无 | 技术栈标签 |

### 子组件 / 辅助函数

`AnalysisResult.tsx` 内嵌两个子组件：
- **`Section`** — 通用卡片容器，接受 `icon`、`title`、`accent`（卡片边框颜色）
- **`Tag`** — 标签组件，用于「不做什么」的胶囊标签展示

---

## 5. Mock Data 存在哪里

```
src/data/
├── mockData.ts    — 5 个预置案例的完整数据 + 4 条产品洞察
└── prompts.ts     — 5 个对应的构建 Prompt 文本
```

### `mockData.ts` 导出

```
presetIdeas: ProductIdea[]     — 5 个预置案例
productInsights: Insight[]     — 4 条底部产品洞察
```

### 每条 `ProductIdea` 数据结构

```typescript
{
  id: string,           // 唯一标识（如 'financial-report-ai'）
  title: string,        // 中文名称（如 '财报 AI'）
  description: string,  // 一句话描述
  analysis: {
    userPersona:      { title, items: string[] }   // 用户画像
    corePain:         { title, items: string[] }   // 核心痛点
    mvpFeatures:      { title, description }[]      // MVP 功能
    wontDo:           string[]                      // 不做什么
    recommendedTools: { name, why }[]               // 推荐轮子
    keyMetrics:       string[]                      // 验证指标
    risks:            string[]                      // 风险
  },
  whackaPrompt: string     // 构建 Prompt
}
```

### `prompts.ts` 导出

```
export const prompts = { ... }
```

用 `function prompt(...parts)` 辅助函数拼接多行文本，避免模板字面量转义问题。导出 5 个 prompt 对象，在 `mockData.ts` 中通过 `whackaPrompt: prompts.financialReport` 引用。

---

## 6. Analyze 按钮后的生成逻辑

### 流程图

```
用户输入 / 点击预设卡片
        │
        ▼
App.tsx: setHasResult(false), setIsLoading(true)
        │
        ▼
  模拟延时 500~800ms（setTimeout）
        │
        ▼
调用 analysisEngine.ts 中的 analyzeIdea(input)
        │
        ▼
analyzeIdea 函数：
  ① 精确匹配 — 检查输入是否包含预设案例的 id/title
  ② 词频匹配 — 按关键词命中数找最相关的预设
  ③ 返回 ProductIdea 对象 + isPreset 标记
        │
        ▼
App.tsx 更新 state:
  setAnalysisResult(result.idea.analysis)
  setWhackaPrompt(result.idea.whackaPrompt)
  setCurrentTitle(result.idea.title)
  setHasResult(true)
  setIsLoading(false)
        │
        ▼
页面渲染 7 个分析模块 + Whacka Prompt 区域
```

### 关键代码位置

```typescript
// src/utils/analysisEngine.ts
export function analyzeIdea(input: string): { idea: ProductIdea; isPreset: boolean } | null
```

当前是**本地规则引擎**（词频匹配），没有调 LLM。匹配不到精确预设时，fallback 到最相似的预设。

---

## 7. 构建 Prompt 是如何生成的

**纯预先编写，不存在「生成」逻辑。**

每个预设案例的 `whackaPrompt` 是手写的 markdown 文本，存储在 `src/data/prompts.ts` 中。

选择预设 → 代码直接取这个字段 → 传给 `WhackaPrompt` 组件展示。

> ⚠️ **面试官可能会问：** "如果用户输入自定义内容，Prompt 能动态生成吗？"
>
> **你的回答：** "当前是预置的，因为 MVP 阶段先验证交互流程。后续可以接 LLM API，输入分析结果 → LLM 动态生成 Prompt，这才是完整闭环。"

### Prompt 内容结构

```
# 构建 Prompt：<项目名>

## 项目描述
<一句话>

## 技术栈
<技术列表>

## 核心功能 (MVP)
<N 条功能>

## 不做的
<N 条边界>

## 关键指标 (可选)
<指标>
```

---

## 8. 如何本地运行

```bash
# 进入项目
cd /workspace/portfolio-workbench/whacka-idea-to-wheels-demo

# 安装依赖（首次）
npm install

# 启动开发服务器（热更新）
npm run dev
# → 默认 http://localhost:5173

# 构建生产版本
npm run build

# 预览构建产物
npm run preview
# → 默认 http://localhost:4173
```

---

## 9. 如何部署

### 部署到 Vercel（推荐，5 分钟）

```
1. 打开 https://vercel.com 用 GitHub 登录
2. 点击「Add New → Project」
3. 导入仓库 buzhidaoa8848-hash/whacka-idea-to-wheels-demo
4. Framework Preset 选 Vite
5. 点 Deploy → 自动完成
6. 得到 https://whacka-idea-to-wheels-demo.vercel.app
```

### 部署到 GitHub Pages

需要手动配置：

```bash
# 1. 安装 gh-pages
npm install -D gh-pages

# 2. package.json 加脚本
# "deploy": "vite build && gh-pages -d dist"

# 3. vite.config.ts 加 base
# base: '/whacka-idea-to-wheels-demo/'

# 4. 运行部署
npm run deploy

# 5. GitHub 仓库 → Settings → Pages → 选 gh-pages 分支
```

> Vercel 更方便，推荐用 Vercel。

---

## 10. 不足与扩展方向

### 当前不足

| 问题 | 说明 |
|:----|:-----|
| **分析引擎是本地规则** | 不是真正的 AI 分析，只是词频匹配预设，用户自定义输入只能 fallback 到最相似预设 |
| **Prompt 是写死的** | 5 个 Prompt 是手写的，不能根据用户输入动态生成 |
| **没有后端** | 不能存用户记录，没有用户反馈闭环 |
| **移动端适配不完整** | 桌面优先，移动端需调整 |

### 扩展方向

| 方向 | 怎么做 | 价值 |
|:----|:------|:-----|
| **接 LLM API** | 用户输入 → LLM 分析 → 动态生成 7 个模块 + Prompt | 从 Demo 变成真产品 |
| **用户注册/历史** | 接入 Supabase 或 Firebase | 体验闭环 |
| **案例社区** | 用户保存自己的分析，公开分享 | 社交裂变 |
| **更多预设** | 再加 5~10 个 AI 产品案例 | 丰富度 |
| **i18n 英文版** | 英文界面 + 英文 Prompt | 投外企 |
| **接入 Whacka 真实 API** | 点击「在 Whacka 中打开」时真正创建项目 | 产品联动 |

### 面试时怎么说不足

> "这个 Demo 目前是纯前端的 MVP，分析引擎用的是本地规则匹配，Prompt 也是预置的。但它的核心价值在于验证了**『分析+Prompt』这个交互流程**是成立的。下一步接上 LLM API 就能变成真正的 AI 产品分析工具，这也是这个 Demo 的扩展空间。"

---

> **最后更新：2026-05-09**
> **GitHub：** https://github.com/buzhidaoa8848-hash/whacka-idea-to-wheels-demo
