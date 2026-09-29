export const resumePath = `${import.meta.env.BASE_URL}张雨豪-简历.pdf`

export const profile = {
  nameZh: '张雨豪',
  nameEn: 'Yuhao Zhang',
  age: '23',
  email: 'cheauncey@163.com',
  phone: '19826563920',
  github: 'https://github.com/cheauncey33',
  githubLabel: 'cheauncey33',
  homepage: 'https://cheauncey.me',
  source: 'https://github.com/cheauncey33/cheauncey33.github.io',
  updated: '2026.09',
}

const zh = {
  meta: {
    title: '张雨豪 · 后端开发 / AI 应用 · 2027 届秋招',
    description:
      '张雨豪，武汉大学计算机技术硕士（2027 届），求职方向为后端开发与 AI 应用开发。经历包括长飞标书审核应用、国网湖北电科院电力物资智能审查平台和 GoFun 高并发票务系统。',
    keywords: '张雨豪,后端开发,Go,AI 应用开发,RAG,Agent,武汉大学,2027届秋招,个人主页',
  },
  nav: {
    intro: '概述',
    internship: '实习',
    work: '项目',
    menu: '菜单',
    close: '收起',
    langSwitch: 'English',
  },
  head: {
    nameEnLabel: 'Yuhao Zhang',
    education: [
      { date: '2021.09 — 2025.07', school: '安徽大学', degree: '本科', major: '计算机科学与技术' },
      { date: '2025.09 — 2027.07', school: '武汉大学', degree: '硕士', major: '计算机技术' },
    ],
    ageLabel: '年龄',
    ageValue: '23 岁',
    targetLabel: '目标岗位',
    targetValue: '后端开发 / AI 应用',
    targetNote: '2027 届应届硕士 · 秋招正式岗位',
    linksLabel: '作品集与在线资料',
    portfolioLabel: '项目作品集',
    githubLabel: 'GitHub',
    resumeLabel: '简历 PDF',
    resumeBtn: '简历',
    emailActionLabel: '复制邮箱地址',
    phoneActionLabel: '复制手机号',
    githubActionLabel: '打开 GitHub 主页',
    copied: '复制成功',
    internshipLabel: '实习经历',
    internship: {
      date: '2026.05 — 2026.08',
      company: '长飞光纤光缆股份有限公司',
      role: 'AI 应用开发实习生',
    },
    projectsLabel: '项目经历',
    projects: ['电力物资智能审查平台', 'GoFun 高并发活动票务系统'],
  },
  hero: {
    ariaLabel: '个人概述',
    role: '后端开发 / AI 应用 · 2027 届秋招',
    focusTitle: '主要学习与开发方向',
    focus: [
      {
        label: '后端开发',
        title: 'Go 高并发服务',
        points: ['并发场景下的库存一致性与异步下单链路', '分层压测定位瓶颈，量化优化前后差异', 'Outbox、幂等、重试等一致性设计'],
      },
      {
        label: 'AI 应用',
        title: 'RAG 与 Agent 落地',
        points: ['RAG 知识库构建与混合检索优化', '文档审查流程的自动化编排', '长任务的断点恢复与可观测性'],
      },
    ],
  },
  skills: {
    title: '技术栈',
    proficientLabel: '熟练',
    familiarLabel: '了解',
    groups: [
      { title: '编程语言', items: ['Go', 'Python'] },
      { title: '开发框架', items: ['Gin', 'GORM', 'FastAPI'] },
      { title: '数据库与中间件', items: ['Redis', 'MySQL', 'RabbitMQ'], familiar: ['PostgreSQL', 'pgvector'] },
      {
        title: 'AI 应用开发',
        items: [
          'RAG',
          'Agent / Workflow',
          'Function Calling',
          'MCP',
          'Prompt Engineering',
        ],
      },
      { title: '网络基础', items: ['TCP/IP', 'UDP', 'HTTP / HTTPS', 'FTP'] },
      { title: '英语能力', items: ['CET-4 608', 'CET-6 514'] },
    ],
  },
  work: {
    label: '项目',
    title: '项目展示',
    internshipTitle: '实习经历',
    projectTitle: '项目经历',
    intro: '三段核心经历：长飞标书审核应用、国网湖北电科院电力物资智能审查平台和 GoFun 高并发活动票务系统。',
    selectLabel: '选择项目',
    whyLabel: '为什么做',
    stackWhyLabel: '技术选型',
    stackLabel: '技术栈',
    outcomeLabel: '关键结果',
    more: '展开细节',
    less: '收起细节',
    repo: '查看 GitHub 仓库',
    demo: '查看演示',
    live: '在线体验',
    items: [
      {
        id: 'bid-review',
        type: 'internship',
        title: '长飞光纤光缆 · 标书审核应用',
        summary: '面向投标部实际标书复核流程，逐条核验招标要求与投标响应，提供证据回溯、缺陷识别和审查报告。',
        background: '2026.05 — 2026.08，长飞光纤光缆股份有限公司 AI 应用开发实习。针对人工审查耗时、要求与响应内容容易疏漏的问题，参与建设从文档解析到报告生成的智能审查系统。',
        stackWhy: '保留招投标书的章节、页码与原文片段，关联招标要求、投标证据和审查结论；结合 BM25 与向量混合检索、RRF 融合、重排序和引用校验完成证据匹配，并通过 OpenTelemetry Trace 串联审查各阶段。',
        stack: ['文档解析', 'BM25', '向量检索', 'RRF', 'Reranker', 'RAG', 'OpenTelemetry'],
        outcomes: [
          { value: '90.4%', note: '证据召回率 Recall@10（200+ 条评测）' },
          { value: '86.25%', note: '缺陷检出率（69 / 80）' },
        ],
        href: null,
        demoHref: null,
        details: [
          { title: '结构化抽取与可追溯审查', body: '负责招标书、投标书的信息抽取，保留章节、页码和原文片段，建立招标要求、投标片段与审查结论的关联，支持逐条核验和来源回溯。' },
          { title: '评测与检索优化', body: '基于人工确认的 10 份招投标书，构建 80 条缺陷评测和 200+ 条召回评测；参与 BM25 与向量混合检索、RRF 融合、重排序及引用校验优化，取得 90.4% Recall@10 和 86.25% 缺陷检出率。' },
          { title: '调用链追踪', body: '通过 OpenTelemetry 实现审查 Trace，记录模型调用上下文、耗时和结果，串联要求规划、证据检索与模型判断，支持结论追溯及异常定位。' },
        ],
      },
      {
        id: 'power-material-review',
        type: 'project',
        title: '国网湖北电科院 · 电力物资智能审查平台',
        summary: '覆盖干式变压器、油浸式变压器、电缆和配电箱等十余类物资标准，实现检测报告全流程智能审查。',
        background: '2025.10 — 2026.05，担任开发负责人。平台已投入真实检测报告审查场景，完成签章完整性检查、检测项抽取、标准证据检索、参数一致性核验和结果生成，并持续根据异常案例优化。',
        stackWhy: '使用 Python / FastAPI 搭建审查服务，PostgreSQL + pgvector 存储结构化条款和向量，Redis 支撑任务状态；以 MinerU 解析标准文档，结合 Dense 检索、全文检索、候选融合与 Reranker 精排，并以 Agent 补充检索和定位表格。',
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Workflow', 'RAG', 'Agent'],
        outcomes: [
          { value: '87%', note: 'TOP 10 召回率（600+ 测试案例）' },
          { value: '100%', note: '报告审查完成率（50 份真实报告）' },
        ],
        href: null,
        demoHref: 'https://rag-audit-platform.app.workbuddy.host/',
        details: [
          { title: '标准知识库与检索', body: '使用 MinerU 结构化解析国标、行标和企业标准，保留章节及表格元数据；结合 Dense 检索、全文检索、候选融合与 Reranker 精排，在 600+ 测试案例上达到 87% 的 TOP 10 召回率。' },
          { title: 'Agentic 审查与工具优化', body: '将固定工作流改造为可自主读取原文、补充检索和定位表格的审查 Agent，使复杂场景审查准确性提升约 15%。row_filter 工具平均减少 2.25 次/Case 的 search/read 调用（32.1%）；按关键词截取候选上下文，使首轮上下文输入减少 63%。' },
          { title: '长任务可靠性', body: '通过 Checkpoint、Case 级状态记录和失败重试实现断点恢复。完成 50 份真实检测报告、2500+ 审查项的连续运行验证，报告完成率 100%，单份报告平均约 12 分钟。' },
        ],
      },
      {
        id: 'gofun',
        type: 'project',
        title: 'GoFun · 高并发活动票务系统',
        summary:
          '面向活动票务与限时抢票场景，支持库存票与选座票两种模式，覆盖主办方经营分析、活动审批和系统运行监控。',
        background:
          '2026.03 — 2026.05，个人项目，独立设计并实现。围绕订单、库存、支付与消息链路构建完整交易闭环，处理限时抢票场景中的吞吐、超卖与丢单问题。',
        stackWhy:
          '服务端采用 Go，并发模型简单、部署依赖少，适合 IO 密集的下单服务；Web 层使用 Gin，中间件即可覆盖鉴权、限流与日志需求。库存预扣通过 Redis + Lua 实现原子扣减，在入口层拦截大部分并发；订单与 Outbox 消息在同一 MySQL 事务中落库，保证写入一致；下单峰值由 RabbitMQ 异步削峰，消费端完成最终扣减确认。监控接入 Prometheus，采集接口延迟、事务耗时、连接池占用与 MQ 积压，作为压测调优的依据。',
        stack: ['Go', 'Gin', 'GORM', 'MySQL', 'Redis', 'RabbitMQ', 'Prometheus'],
        outcomes: [
          { value: '366+ tx/s', note: '订单消费速率（原 260+）' },
          { value: '2.1k QPS', note: '混合流量吞吐（原 1.3k）' },
        ],
        href: 'https://github.com/cheauncey33/gofun',
        demoHref: 'https://github.com/cheauncey33/gofun/blob/master/docs/demo/gofun-overview.gif',
        details: [
          {
            title: '购票链路与库存控制',
            body: '库存型售票采用 Redis Lua 原子预扣 → 订单与 Outbox 同事务落库 → RabbitMQ 异步投递 → 消费端最终确认数据库存；选座采用“一座一行”的座位级库存模型，通过数据库事务与条件更新实现多座位原子扣减。',
          },
          {
            title: '一致性与异常恢复',
            body: 'Outbox 负责订单与消息的一致性，消费端用幂等、唯一约束与状态更新处理重复投递，以及支付回调与超时关单的并发竞态；Redis 记录库存预扣，后台任务分批恢复超时记录，并周期性以 MySQL 为基准校准 Redis 库存。',
          },
          {
            title: '压测与性能优化',
            body: '使用 Prometheus 监控接口延迟、事务耗时、连接池与 MQ 积压，配合分层压测定位热点库存和连接竞争，将单票档库存拆分为多分桶，调整消费端并发、拆分 HTTP / Worker 数据库连接池，并为活动目录增加短 TTL 缓存。',
          },
        ],
      },
    ],
  },
  footer: {
    source: '站点源码',
    backToTop: '回到顶部',
  },
}

const en = {
  meta: {
    title: 'Yuhao Zhang · Backend / AI Application · 2027 Graduate',
    description:
      'Yuhao Zhang, MSc candidate in Computer Technology at Wuhan University (2027 cohort). Experience: YOFC bid review application, State Grid Hubei power material review platform, and GoFun high-concurrency ticketing system.',
    keywords: 'Yuhao Zhang,backend engineer,Go,AI engineering,RAG,Agent,Wuhan University,portfolio',
  },
  nav: {
    intro: 'Overview',
    internship: 'Internship',
    work: 'Work',
    menu: 'Menu',
    close: 'Close',
    langSwitch: '中文',
  },
  head: {
    nameEnLabel: 'Yuhao Zhang',
    education: [
      { date: '2021.09 — 2025.07', school: 'Anhui University', degree: 'BSc', major: 'Computer Science & Technology' },
      { date: '2025.09 — 2027.07', school: 'Wuhan University', degree: 'MSc', major: 'Computer Technology' },
    ],
    ageLabel: 'Age',
    ageValue: '23',
    targetLabel: 'Target role',
    targetValue: 'Backend / AI Application',
    targetNote: '2027 cohort MSc candidate · full-time position',
    linksLabel: 'Portfolio & links',
    portfolioLabel: 'Projects',
    githubLabel: 'GitHub',
    resumeLabel: 'Resume PDF',
    resumeBtn: 'Resume',
    emailActionLabel: 'Copy email address',
    phoneActionLabel: 'Copy phone number',
    githubActionLabel: 'Open GitHub profile',
    copied: 'Copied',
    internshipLabel: 'Internship',
    internship: {
      date: '2026.05 — 2026.08',
      company: 'YOFC',
      role: 'AI Application Development Intern',
    },
    projectsLabel: 'Projects',
    projects: ['Power Material Review Platform', 'GoFun High-Concurrency Ticketing'],
  },
  hero: {
    ariaLabel: 'Overview',
    role: 'Backend / AI application · 2027 campus recruitment',
    focusTitle: 'What I study and build',
    focus: [
      {
        label: 'Backend',
        title: 'Go services under load',
        points: ['Stock consistency and async order pipelines under concurrency', 'Layered load testing to locate bottlenecks and quantify gains', 'Outbox, idempotency and retries for consistency'],
      },
      {
        label: 'AI applications',
        title: 'RAG and agents in production',
        points: ['RAG knowledge-base construction and hybrid retrieval tuning', 'Automated orchestration for document-review workflows', 'Resumable, observable long-running jobs'],
      },
    ],
  },
  skills: {
    title: 'Tech stack',
    proficientLabel: 'Proficient',
    familiarLabel: 'Familiar',
    groups: [
      { title: 'Languages', items: ['Go', 'Python'] },
      { title: 'Development frameworks', items: ['Gin', 'GORM', 'FastAPI'] },
      { title: 'Databases & middleware', items: ['Redis', 'MySQL', 'RabbitMQ'], familiar: ['PostgreSQL', 'pgvector'] },
      {
        title: 'AI application development',
        items: [
          'RAG',
          'Agent / Workflow',
          'Function Calling',
          'MCP',
          'Prompt Engineering',
        ],
      },
      { title: 'Networking', items: ['TCP/IP', 'UDP', 'HTTP / HTTPS', 'FTP'] },
      { title: 'English', items: ['CET-4 608', 'CET-6 514'] },
    ],
  },
  work: {
    label: 'Work',
    title: 'Selected projects',
    internshipTitle: 'Internship experience',
    projectTitle: 'Project experience',
    intro:
      'Three core experiences: YOFC bid review, the State Grid Hubei power material review platform, and GoFun high-concurrency ticketing.',
    selectLabel: 'Choose a project',
    whyLabel: 'Why',
    stackWhyLabel: 'Stack rationale',
    stackLabel: 'Stack',
    outcomeLabel: 'Key results',
    more: 'Show details',
    less: 'Hide details',
    repo: 'View repository',
    demo: 'View demo',
    live: 'Try it live',
    items: [
      {
        id: 'bid-review',
        type: 'internship',
        title: 'YOFC · Bid Review Application',
        summary: 'A bid review system used by the tendering team to verify requirements against responses, trace evidence, detect defects, and generate reports.',
        background: 'May–August 2026, AI Application Development Intern at YOFC. Helped build an intelligent review flow from document parsing through report generation to reduce time and omissions in manual bid reviews.',
        stackWhy: 'Preserved chapter, page and source excerpts when extracting tender and bid documents, linking requirements, evidence and findings. Matched evidence with BM25 and vector hybrid retrieval, RRF fusion, reranking and citation checks; traced review stages with OpenTelemetry.',
        stack: ['Document parsing', 'BM25', 'Vector search', 'RRF', 'Reranker', 'RAG', 'OpenTelemetry'],
        outcomes: [
          { value: '90.4%', note: 'evidence Recall@10 (200+ evaluations)' },
          { value: '86.25%', note: 'defect detection (69 / 80)' },
        ],
        href: null,
        demoHref: null,
        details: [
          { title: 'Structured extraction and traceability', body: 'Extracted structured information from tender and bid documents while preserving chapter, page and source text, linking requirements, bid excerpts and findings for item-by-item review.' },
          { title: 'Evaluation and retrieval', body: 'Built an 80-case defect set and 200+ retrieval cases from 10 manually confirmed document pairs. Helped tune hybrid retrieval, RRF fusion, reranking and citation checks, reaching 90.4% Recall@10 and 86.25% defect detection.' },
          { title: 'Traceability', body: 'Implemented OpenTelemetry traces across requirement planning, evidence retrieval and model decisions, recording context, latency and results for auditing and debugging.' },
        ],
      },
      {
        id: 'power-material-review',
        type: 'project',
        title: 'State Grid Hubei · Power Material Review Platform',
        summary: 'Automated inspection report review across more than ten material categories, including dry and oil transformers, cables and distribution boxes.',
        background: 'October 2025–May 2026, development lead. Deployed for real inspection report reviews, covering seal completeness, test item extraction, standards evidence retrieval, parameter checks and result generation.',
        stackWhy: 'Built the review service with Python and FastAPI, storing structured clauses and vectors in PostgreSQL + pgvector and task state in Redis. MinerU parsed standards, while dense and full-text search, candidate fusion and reranking retrieved evidence. An agent performs follow-up retrieval and table lookup.',
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Redis', 'Workflow', 'RAG', 'Agent'],
        outcomes: [
          { value: '87%', note: 'recall@10 across 600+ test cases' },
          { value: '100%', note: 'report completion (50 real reports)' },
        ],
        href: null,
        demoHref: 'https://rag-audit-platform.app.workbuddy.host/',
        details: [
          { title: 'Standards and retrieval', body: 'Parsed national, industry and enterprise standards with MinerU, retaining chapter and table metadata. Dense and full-text retrieval, candidate fusion and a reranker reached 87% recall@10 across 600+ test cases.' },
          { title: 'Agent and tool optimization', body: 'Converted the fixed workflow into an agent that reads source text, retrieves more evidence and locates tables; accuracy improved about 15% on complex cases. row_filter cut search/read calls by 2.25 per case (32.1%), and keyword-based excerpts reduced first-round context by 63%.' },
          { title: 'Long-running reliability', body: 'Checkpoints, per-case status and retries enable resuming unfinished review items. A continuous run over 50 real reports and 2500+ items completed 100% of reports, averaging about 12 minutes each.' },
        ],
      },
      {
        id: 'gofun',
        type: 'project',
        title: 'GoFun · High-Concurrency Ticketing System',
        summary:
          'A ticketing system for events and flash sales supporting both stock-based and seat-selection modes, with organizer analytics, event approval and runtime monitoring.',
        background:
          'March–May 2026, independently designed and built this personal project. The order, inventory, payment and messaging paths form a complete transaction flow designed for flash-sale throughput and stock consistency.',
        stackWhy:
          'The service is written in Go: a straightforward concurrency model and few deployment dependencies suit an IO-heavy ordering service, while Gin covers the web layer and its middleware handles auth, rate limiting and logging. Stock pre-deduction is an atomic Redis + Lua operation that absorbs most of the concurrency; orders and Outbox messages are written in a single MySQL transaction to keep the two consistent; RabbitMQ buffers the ordering peak and the consumer side confirms the final deduction. Prometheus collects endpoint latency, transaction time, connection pool usage and MQ backlog as the basis for load-test tuning.',
        stack: ['Go', 'Gin', 'GORM', 'MySQL', 'Redis', 'RabbitMQ', 'Prometheus'],
        outcomes: [
          { value: '366+ tx/s', note: 'order throughput (was 260+)' },
          { value: '2.1k QPS', note: 'mixed-load throughput (was 1.3k)' },
        ],
        href: 'https://github.com/cheauncey33/gofun',
        demoHref: 'https://github.com/cheauncey33/gofun/blob/master/docs/demo/gofun-overview.gif',
        details: [
          {
            title: 'Purchase path & stock control',
            body: 'Stock tickets go through atomic Redis Lua pre-deduction → order + Outbox written in one transaction → async RabbitMQ delivery → consumer-side confirmation in the database. Seat selection uses a one-row-per-seat inventory model, where a transaction with conditional updates makes multi-seat deduction atomic.',
          },
          {
            title: 'Consistency & failure recovery',
            body: 'The Outbox keeps orders and messages consistent; consumers handle redelivery with idempotency, unique constraints and state updates, plus the race between payment callbacks and timeout closure. Redis tracks pre-deductions, a background job recovers expired records in batches, and Redis stock is periodically reconciled against MySQL.',
          },
          {
            title: 'Load testing & optimization',
            body: 'Prometheus monitored endpoint latency, transaction time, connection pools and MQ backlog. Layered load tests located hot stock rows and connection contention; I split single-tier stock into multiple buckets, tuned consumer concurrency, split HTTP and worker database pools, and added a short-TTL cache for the event catalog.',
          },
        ],
      },
    ],
  },
  footer: {
    source: 'Source code',
    backToTop: 'Back to top',
  },
}

export const locales = { zh, en }
export const localeKeys = ['zh', 'en']
