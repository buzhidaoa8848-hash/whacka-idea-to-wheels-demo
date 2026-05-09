# Whacka — Idea-to-Wheels Copilot Demo

> **把你的产品想法，变成可执行的构建计划。**

面向 AI App Builder 的产品工程 Demo。输入一个 AI 产品想法，自动拆解为 **用户画像 → 核心痛点 → MVP 功能 → 不做什么 → 推荐轮子 → 验证指标 → 风险** 的全链路分析，并生成可直接在 Whacka / Claude Code 中使用的构建 Prompt。

## 为什么做这个

Whacka 的核心理念是 **「轮子优先」**——AI App 的共性组件（RAG、流式响应、PDF 解析、图表等）不应该重复造，但大多数 AI App Builder 的问题不是「没有轮子」，而是 **「不知道用什么轮子、按什么顺序拼」**。

这个 Demo 展示的是 Whacka 的「产品工程」视角：

1. 从模糊想法到结构化分析（用户画像 + 痛点 + MVP）
2. 到技术选型（轮子清单 + 为什么选它）
3. 到可执行的构建 Prompt
4. 到边界意识（第一版不做什么）

## 适合谁

- **投递 AI / 数据科学实习岗位** — 展示你的产品思维 + 技术执行力
- **做 Whacka 类似产品的创业者** — 参考界面交互和产品叙事
- **AI App Builder 学习者** — 理解 Idea → Analysis → Build 的全链路

## 技术栈

| 层 | 技术 |
|---|---|
| 构建 | Vite 8 |
| 框架 | React 19 + TypeScript 5 |
| 样式 | Tailwind CSS 4 |
| 数据 | 本地 JSON Mock Data（无后端） |
| 分析引擎 | 本地规则 + 预置案例匹配 |

## 预置案例

| # | 案例 | 说明 |
|---|------|------|
| 1 | 📊 **财报 AI** | 一键上传财报 PDF，AI 自动提取关键指标、生成摘要、对比同业 |
| 2 | 📚 **课程复习 Agent** | 上传课件，AI 以问答形式帮你巩固知识点 |
| 3 | 🎯 **面试准备 Agent** | 岗位匹配、八股问答、Mock 面试、STAR 话术生成 |
| 4 | 📱 **小红书选题工具** | 基于热点趋势，帮助创作者找到爆款选题灵感 |
| 5 | 📈 **量化研究助手** | 策略回测、因子分析、风险归因，一切跑在本地 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
├── main.tsx                    # 入口
├── App.tsx                     # 主页面（状态管理 + 组件组装）
├── index.css                   # Tailwind + 自定义样式
├── types/
│   └── index.ts                # TypeScript 类型定义
├── data/
│   ├── mockData.ts             # 5 个预置案例 + 产品洞察数据
│   └── prompts.ts              # 构建 Prompt 模板
├── utils/
│   └── analysisEngine.ts       # 分析引擎（本地匹配 + 规则）
└── components/
    ├── Header.tsx              # 顶栏导航
    ├── IdeaInput.tsx           # 想法输入 + 预置案例选择
    ├── AnalysisResult.tsx      # 7 个分析模块展示
    ├── WhackaPrompt.tsx        # 可复制的构建 Prompt
    ├── ProductInsight.tsx      # "Why This Matters" 产品洞察
    └── Footer.tsx              # 页脚
```

## 录屏展示技巧

- **预设案例演示**：依次点击 5 个预置卡片，展示每个案例完整的分析输出
- **自定义输入**：输入一个新想法，展示「即使不在预设中也能给出有意义的分析」
- **构建 Prompt**：点击「复制」按钮，展示从分析到构建的无缝衔接
- **底部洞察**：滚动到底部，展示产品思维层

## 为什么适合 Whacka 这类产品

### 1. 不是模板，是分析引擎
传统 Low-code 平台给你一个空画布，你不知道画什么。Whacka 从「产品经理视角的分析」开始——先想清楚做什么，再动手。

### 2. 「不做什么」和「做什么」一样重要
5 个案例都有明确的「第一版不做什么」列表。知道边界才能快速交付，这是 AI App Builder 最稀缺的能力。

### 3. 轮子推荐 = 技术决策辅助
不是简单列工具名，而是附带了 **「为什么选它」**——这是给面试官看的亮点：你不仅会用轮子，还知道为什么用。

### 4. 构建 Prompt = 可执行的交付物
最后的 Prompt 不是装饰品——复制到 Whacka / Claude Code 就能开始构建。分析+构建一条龙。

## License

MIT — 自由使用于作品集展示、面试准备、产品灵感参考。
