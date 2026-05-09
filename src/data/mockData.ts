import type { ProductIdea } from '../types';
import { prompts } from './prompts';

export const presetIdeas: ProductIdea[] = [
  {
    id: 'financial-report-ai',
    title: '财报 AI',
    description: '一键上传公司财报 PDF，AI 自动提取关键财务指标、生成摘要、对比同业、给出投资洞察',
    analysis: {
      userPersona: {
        title: '🎯 用户画像',
        items: [
          '个人投资者 — 没时间逐页读财报，想要 5 分钟看懂核心数字',
          '财经自媒体 — 需要快速批量产出财报解读内容',
          '投资分析师助理 — 天天被老板催「给我一份 XX 公司关键指标」',
          '初创企业创始人 — 想快速对比竞品财务状况',
        ],
      },
      corePain: {
        title: '💔 核心痛点',
        items: [
          '一份财报 50~200 页，人工扫读至少 30 分钟',
          '关键数字散落在不同章节，容易遗漏重要指标',
          '跨公司对比需要手动拉 Excel，费时费力',
          '英文财报对中文用户不友好，翻译+理解双重门槛',
        ],
      },
      mvpFeatures: [
        { title: 'PDF 上传 + OCR 提取', description: '支持拖拽上传财报 PDF，自动 OCR 识别表格和文本' },
        { title: '智能摘要生成', description: 'LLM 自动生成 500 字以内的财报摘要，涵盖营收、利润、现金流等核心指标' },
        { title: '关键指标看板', description: '收入/毛利率/净利率/ROE/负债率等 10+ 关键指标一键提取，可视化展示' },
        { title: '同业对比', description: '输入竞品代码，自动拉取同行数据生成对比表' },
        { title: '一句话投资洞察', description: '基于历史趋势给出「同比增/降 XX%，原因是…」的可读结论' },
      ],
      wontDo: [
        '不做股票推荐 — 我们给数据，不下买卖判断',
        '不做实时行情 — 财报是静态数据，不需要 websocket',
        '不做多语言翻译全文 — 只提取关键段落',
        '不做文档对比 — 只做单份财报解析',
      ],
      recommendedTools: [
        { name: 'pdf.js / PyMuPDF', why: 'PDF 解析和表格提取最成熟的方案' },
        { name: 'OpenAI / Claude API', why: '财报摘要和数字提取，GPT-4o 和 Claude 3.5 性价比最高' },
        { name: 'Chart.js / Recharts', why: '轻量级前端图表库，展示财务指标趋势' },
        { name: 'Supabase / PostgreSQL', why: '存储历史财报数据，支持 SQL 对比查询' },
      ],
      keyMetrics: [
        '单份财报解析耗时 < 30 秒（含 PDF 下载 + OCR）',
        '关键指标提取准确率 > 95%（人工抽查）',
        '用户留存率（7 日回访）> 40%',
        'NPS > 50（目标用户为个人投资者）',
      ],
      risks: [
        'PDF 排版多样，OCR 可能漏读或错读数字 → 需人工确认兜底',
        '财务术语 LLM 幻觉风险 → 关键数字必须原文引用 + 页码标注',
        '用户隐私担忧 → 声明不上传原始 PDF 到训练集',
      ],
    },
    whackaPrompt: prompts.financialReport,
  },
  {
    id: 'course-review-agent',
    title: '课程复习 Agent',
    description: 'AI 驱动的一对一课程复习助手，支持上传课件/笔记，以问答和测验形式帮你巩固知识点',
    analysis: {
      userPersona: {
        title: '🎯 用户画像',
        items: [
          '大学生 — 期末复习周，面对几百页 PPT 不知道从哪开始',
          '考研/考证考生 — 自学效率低，缺少针对性反馈',
          '在线课程学习者 — 看了课不等于学会了，需要主动测验',
        ],
      },
      corePain: {
        title: '💔 核心痛点',
        items: [
          '复习资料多而散，PPT / PDF / 笔记在不同地方',
          '自己看书容易走神，缺乏交互式反馈',
          '不知道哪些知识点已经掌握、哪些还没',
          '刷题没有针对性，不清楚薄弱环节在哪',
        ],
      },
      mvpFeatures: [
        { title: '资料上传聚合', description: '支持拖拽上传 PDF / Markdown / 图片笔记，AI 自动解析合并' },
        { title: '知识点图谱生成', description: 'LLM 自动提取课件中的核心概念，生成树状知识图谱' },
        { title: '智能问答交互', description: '基于上传内容，AI 以教师口吻出题 + 追问 + 讲解错题' },
        { title: '掌握度追踪', description: '每个知识点标红/黄/绿三色，直观显示掌握程度' },
        { title: '一键生成复习提纲', description: '根据薄弱环节自动生成考前突击清单' },
      ],
      wontDo: [
        '不做作业代写 — 只做辅助复习，不替学生完成作业',
        '不做视频课程 — 只处理文本/图片形式的资料',
        '不做同学间对比 — 不显示其他用户的学习数据',
        '不做题库市场 — 全部内容基于用户上传资料生成',
      ],
      recommendedTools: [
        { name: 'LangChain / LlamaIndex', why: 'RAG 核心框架，文档索引 + 检索问答' },
        { name: 'Markmap / D3.js', why: '知识图谱可视化，Markmap 将 Markdown 转思维导图' },
        { name: 'Vercel AI SDK', why: '流式 AI 响应，打字机效果提升交互感' },
        { name: 'localStorage / IndexedDB', why: '本地存储掌握度数据，无须后端' },
      ],
      keyMetrics: [
        '单份 100 页课件索引耗时 < 2 分钟',
        'QA 回答准确率 > 90%（基于课件内容）',
        '用户单次会话平均交互 > 10 轮',
        '复习后自测正确率提升 > 20%',
      ],
      risks: [
        'LLM 可能超出课件范围回答 → 必须限定在「仅基于上传内容」',
        'OCR 识别公式/图表不准确 → 建议用户优先上传 Markdown/纯文本',
        '用户依赖复习 Agent 替代学习 → 设计中强调「主动测验 + 引导回忆」',
      ],
    },
    whackaPrompt: prompts.courseReview,
  },
  {
    id: 'interview-prep-agent',
    title: '面试准备 Agent',
    description: '针对 AI / 数据科学岗位的面试准备工具，支持岗位匹配、八股问答、Mock 面试、STAR 话术生成',
    analysis: {
      userPersona: {
        title: '🎯 用户画像',
        items: [
          'AI / 数据科学应届生 — 海投简历 0 回复，面试节奏跟不上',
          '转行 AI 的工程师 — 基础八股不熟，实战项目薄弱',
          '准备跳槽的中级工程师 — 需要 Mock 面试 + 行为面打磨',
        ],
      },
      corePain: {
        title: '💔 核心痛点',
        items: [
          '面经散落在各个平台，搜集整理成本高',
          '知道八股答案但面试时说不清楚',
          '项目经历不会包装成 STAR 话术',
          '缺乏真实面试环境和时间压力的模拟',
        ],
      },
      mvpFeatures: [
        { title: '岗位匹配分析', description: '粘贴 JD，AI 自动拆解硬技能/软技能/加分项，标出匹配度' },
        { title: '八股智能问答', description: '按岗位筛选高频八股题，支持 AI 追问和纠错' },
        { title: 'Mock 面试模拟', description: 'AI 担任面试官，按真实节奏提问 + 计时 + 评分' },
        { title: 'STAR 话术生成', description: '输入项目经历，自动生成 3 个版本的 STAR 话术（30s/60s/90s）' },
        { title: '薄弱点雷达图', description: '从回答质量自动分析薄弱维度（ML/工程/业务/行为）' },
      ],
      wontDo: [
        '不做简历代写 — 只做内容优化建议',
        '不做内推/直推 — 只做面试准备',
        '不做实时面经爬取 — 使用编辑精选题库',
        '不做视频面试 — 纯文本/语音模拟',
      ],
      recommendedTools: [
        { name: 'Whacka / Claude Code', why: '快速迭代前后端 + AI 逻辑' },
        { name: 'Framer Motion', why: '面试计时器、倒计时等动画交互' },
        { name: 'react-markdown', why: '展示 AI 生成的格式化回答' },
        { name: 'Recharts / Chart.js', why: '薄弱点雷达图可视化' },
      ],
      keyMetrics: [
        'Mock 面试日活 > 30 分钟',
        '用户每周使用次数 > 3 次',
        'STAR 话术满意度 > 4.5 / 5.0',
        '面试后 offer 率（用户自报）比使用前提升',
      ],
      risks: [
        'AI 面试官评分标准可能不公允 → 明确「仅供参考」',
        '八股题库可能过时 → 标注「更新于 YYYY-MM-DD」',
        '用户可能背答案而不理解 → 设计追问机制检测理解深度',
      ],
    },
    whackaPrompt: prompts.interviewPrep,
  },
  {
    id: 'xiaohongshu-topic-tool',
    title: '小红书选题工具',
    description: 'AI 驱动的小红书选题规划助手，基于热点趋势帮助创作者找到爆款选题灵感',
    analysis: {
      userPersona: {
        title: '🎯 用户画像',
        items: [
          '小红书个人博主 — 每天为选题发愁，数据不稳定',
          '品牌新媒体运营 — 需要批量产出符合品牌调性的笔记',
          '想做副业的上班族 — 刚开始做小红书，不懂平台规则和选题逻辑',
        ],
      },
      corePain: {
        title: '💔 核心痛点',
        items: [
          '选题靠运气，不知道什么能火',
          '有话题不确定怎么切入才能吸引点击',
          '标题党不会写，数据好的笔记标题有套路',
          '不知道对标账号的选题逻辑和内容结构',
        ],
      },
      mvpFeatures: [
        { title: '热点选题挖掘', description: '基于预置热点词库 + 编辑精选，推荐当前高潜力选题方向' },
        { title: '标题生成器', description: '输入主题，AI 基于爆款公式生成 10 个备选标题，附带点击率预估' },
        { title: '内容结构模板', description: '根据选题类型（测评/教程/Vlog/干货）自动推荐笔记结构框架' },
        { title: '对标分析', description: '输入对标账号，AI 分析其选题偏好、内容结构、互动数据' },
        { title: '排期日历', description: '生成一周/一个月的内容排期日历，节奏可视化管理' },
      ],
      wontDo: [
        '不做数据刷量 — 不提供任何刷赞/刷粉功能',
        '不做搬运/抄袭检测 — 只做原创辅助',
        '不做私信/评论回复 — 只做内容创作阶段',
        '不做实时爬虫 — 使用本地规则 + 编辑数据',
      ],
      recommendedTools: [
        { name: 'shadcn/ui', why: '高质量 UI 组件，快速搭建后台风格界面' },
        { name: 'date-fns', why: '排期日历的日期处理' },
        { name: 'react-beautiful-dnd', why: '内容排期拖拽排序' },
        { name: 'OpenAI API', why: '标题生成和热点挖掘，GPT-4o 最擅长' },
      ],
      keyMetrics: [
        '周活跃用户 > 10 次打开',
        '标题采纳率 > 60%（用户实际使用生成的标题）',
        '内容模板使用率 > 70%',
        '用户留存（次周回访）> 50%',
      ],
      risks: [
        '热点词库可能滞后 → 标注数据更新时间，鼓励用户反馈',
        '标题预估点击率纯属参考 → 明确 disclaimer',
        '对标分析数据依赖本地规则 → 标注分析范围',
      ],
    },
    whackaPrompt: prompts.xiaohongshu,
  },
  {
    id: 'quant-research-assistant',
    title: '个人量化研究助手',
    description: '个人开发者级别的量化研究工具箱，支持策略回测、因子分析、风险归因，一切跑在本地',
    analysis: {
      userPersona: {
        title: '🎯 用户画像',
        items: [
          '个人量化交易者 — 想研究策略但门槛高，平台太贵',
          '金融工程学生 — 学了理论没有实际回测环境练手',
          '业余数据科学家 — 想用 ML/DL 做法预测但缺金融领域知识',
          '量化自媒体 — 需要快速验证策略想法，产出分析内容',
        ],
      },
      corePain: {
        title: '💔 核心痛点',
        items: [
          'QuantConnect / 聚宽等平台贵 or 限制多',
          '从想法到回测的路径太长，配置环境就要半天',
          '因子分析、风险归因等专业功能门槛高',
          '策略表现可视化不够直观，不能用录屏展示',
        ],
      },
      mvpFeatures: [
        { title: '策略编辑器', description: '基于模板的 Python 策略编辑器，预置均线/动量/均值回复模板' },
        { title: '本地回测引擎', description: '基于历史 K 线数据的快速回测，输出收益曲线 + 核心指标' },
        { title: '单因子分析', description: 'IC/IR/分组收益/多空收益，可视化因子表现' },
        { title: '风险归因看板', description: '最大回撤 / Sharpe / Calmar / 行业暴露 / 风格暴露' },
        { title: '策略对比模式', description: '并排对比 2~4 个策略的收益曲线和指标表' },
      ],
      wontDo: [
        '不做实盘交易 — 只做研究/回测，不接券商 API',
        '不做实时行情 — 使用本地历史数据文件',
        '不做自动优化 — 用户手动调整参数',
        '不做因子库市场 — 只提供基础技术因子',
      ],
      recommendedTools: [
        { name: 'Pandas + NumPy', why: '回测引擎核心计算，Python 量化生态标配' },
        { name: 'Plotly / ECharts', why: '交互式金融图表，支持 zoom/pan' },
        { name: 'PyScript / WebAssembly', why: '在浏览器中跑 Python 回测（实验性）' },
        { name: 'Jupyter + Voila', why: '数据探索 + 一键转 web 应用' },
      ],
      keyMetrics: [
        '单次回测耗时 < 5 秒（5 年日频数据）',
        '策略对比并排展示 >= 4 个',
        '因子 IC 计算 < 1 秒',
        '新用户从打开到第一次回测 < 3 分钟',
      ],
      risks: [
        '本地回测性能瓶颈 → 大数据集建议 dask/vaex',
        '历史表现不代表未来 → 每个策略页标注 disclaimer',
        '因子分析容易 overfitting → 默认划分样本内/样本外',
      ],
    },
    whackaPrompt: prompts.quant,
  },
];

export const productInsights = [
  {
    title: '🚀 从 Idea 到 Demo 的「轮子优先」哲学',
    content:
      'Whacka 的核心理念是：**不用重复造轮子**。每个 AI App 的共性组件（RAG、流式响应、PDF 解析、图表、记忆、状态管理）都应该开箱即用。你只需要关注你的产品逻辑和 UX 差异点。',
  },
  {
    title: '🎯 AI App Builder 的最大陷阱',
    content:
      '大多数 AI App Builder 第一版就死在「想太多」。MVP 的功能取舍比功能叠加重要 10 倍。以上 5 个案例的「不做什么」列表和「做什么」一样重要——知道边界才能快速交付。',
  },
  {
    title: '⚡ Whacka 的差异化：构建 Prompt > 项目模板',
    content:
      '传统 Low-code 平台给你一个空画布，你还是不知道画什么。Whacka 给你的是一份**站在产品经理视角的构建 Prompt**——用户画像 → 痛点 → MVP → 轮子清单 → Prompt。从分析到构建一条龙。',
  },
  {
    title: '🔑 投实习的核心：展示「产品思维 + 技术执行力」',
    content:
      '面试官想看到的不是你会写多少代码，而是你能不能把一个模糊想法拆成可执行的 MVP。这个 Demo 展示的就是这种能力——从想法到分析到选型到 Prompt，全链路覆盖。',
  },
];
