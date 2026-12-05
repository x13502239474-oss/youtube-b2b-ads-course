import type { ChapterData } from '../../types/course';

export const chapter4: ChapterData = {
  id: 'ch-4',
  number: 4,
  slug: 'demand-gen-setup',
  stageId: 'stage-2',
  title: 'YouTube Demand Gen（需求开发系列）完整搭建实操',
  subtitle: '搞定从 VAC 升级而来的 Demand Gen 架构、分阶段出价、冷启动预算底线与纯 YouTube 频道控制',
  readTimeMinutes: 13,
  deliverable: '搭建完成“仅限 YouTube 版位”的 Demand Gen 广告系列（含双尺寸视频素材 + 附加线索表单）',
  learningObjectives: [
    '理解为什么 Google 已将原 Video Action Campaigns（视频行动广告）全面升级整合为 Demand Gen（需求开发广告系列）。',
    '掌握 Demand Gen 的正确创建路径、转化目标纯化原则（只留独立站表单提交，去掉页面浏览）以及分阶段出价策略。',
    '牢记冷启动日预算底线（至少为预估目标 CPA 的 2–3 倍），避免因为每天只投 $15 导致算法永远学不出来。',
    '掌握防预算分散的核心动作：在广告组层级用 Channel Controls（频道控制）锁定纯 YouTube（贴片 + 信息流 + Shorts），并配合附加线索表单实现双网捕鱼。',
  ],
  foundations: {
    intro: [
      '如果你在网络上看两年前的 YouTube 投流教程，里面一定会让你新建“Video Action Campaigns（VAC，视频行动广告）”。但按照 Google 的平台路线图，旧版 VAC 已经全面升级并整合进 **Demand Gen（需求开发广告系列）**。',
      '很多刚上手的投放人员在建 Demand Gen 时，直接一路点击“下一步”用系统默认配置开跑，结果一周后一看花费报表：预算一半以上被花在了 Google Discover 图文信息流、Gmail 促销邮件广告甚至第三方展示网络（GDN）里，真正播在 YouTube 上的高意向视频流量没剩多少。这一章就是帮你把所有后台开关锁到最精准的实战配置。',
    ],
    concepts: [
      {
        term: 'Demand Gen（需求开发系列）',
        enTerm: 'Google Ads Demand Gen Campaign',
        plainExplain:
          'Google Ads 目前专门用来跑视觉与视频转化的主力广告系列，支持在同一个广告组里同时投放横屏视频、竖屏 Shorts 和图文素材，覆盖 YouTube、Discover 和 Gmail。',
        whyItMatters:
          '它是原 Video Action Campaigns（VAC）的官方升级替代品，也是当前 YouTube B2B 获客的绝对主力系列。',
      },
      {
        term: '尽可能提高转化次数 vs 目标每次转化费用',
        enTerm: 'Maximize Conversions vs Target CPA',
        plainExplain:
          'Maximize Conversions 是“在每天预算花完的前提下，让 AI 尽量多找填表的人，不限制单条价格上限”；Target CPA 则是“给 AI 定一个目标单条线索价格上限（例如 $40），让它围绕这个成本去抢量”。',
        whyItMatters:
          '冷启动初期样本太少，如果一上来就设死很低的 Target CPA，系统会因为不敢出价而直接“跑不动、没曝光”。必须先靠 Maximize Conversions 喂饱 15–30 个样本，再切到 Target CPA 控本放量。',
      },
      {
        term: '频道控制（Channel Controls）',
        enTerm: 'Ad Group Level Channel Controls',
        plainExplain:
          'Demand Gen 广告组后台的一组手动勾选开关，允许你指定广告只出现在哪些 Google 平台版位（如仅限 YouTube 贴片/信息流/Shorts），还是自动铺满全网。',
        whyItMatters:
          '高客单 B2B 视频的信任感来自 45–90 秒深度演示，只有勾选纯 YouTube 版位，才能确保每一分钱都花在深度观看视频的高意向买家身上，不被 Discover 图文或 Gmail 邮箱稀释。',
      },
      {
        term: '附加线索表单（Lead Form Asset）',
        enTerm: 'Google Lead Form Asset',
        plainExplain:
          '直接挂载在 YouTube 广告下方的一张站内表单。手机端买家点广告按钮时不用跳转到独立站网页，直接在 YouTube 弹窗里点两下就能提交邮箱和电话（往往会自动预填他 Google 账号里的邮箱）。',
        whyItMatters:
          '配合独立站落地页一起开，相当于“电脑深度调研进独立站 + 手机端懒得跳网页直接站内留资”的双网捕鱼结构。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-4-1',
      title: '4.1 搭建步骤、出价策略与预算底线',
      paragraphs: [
        'Google 已全面将原 Video Action Campaigns（视频行动广告）升级整合至 Demand Gen（需求开发广告系列），这是当前 YouTube B2B 获客的绝对主力系列。搭建时请严格遵循以下 3 项核心规范：',
        '1. 新建系列：Google Ads → 新建广告系列 → 营销目标选 **潜在客户（Leads）** → **仅保留你验证好的“独立站表单提交”转化目标（务必去掉无关的页面浏览、停留时长等浅层目标）** → 系列类型选 **需求开发（Demand Gen）**。',
        '2. 分阶段出价策略：\n• **冷启动前 2–4 周**：选择 **尽可能提高转化次数（Maximize Conversions）**，先不设死 Target CPA，让系统以最快速度积累 **15–30 个真实表单样本**；\n• **数据跑稳后**：勾选 **设置目标每次转化费用（Target CPA）**，数值设为 **过去 14 天平均 CPA 的 1.1 倍**（给系统留 10% 竞价弹性空间，避免直接压死曝光），稳步控本放量。',
        '3. 冷启动预算底线：YouTube 算法学习需要充足转化样本，单系列日预算建议至少为 **预估目标 CPA 的 2–3 倍**（例如欧美机械目标线索 $35，日预算建议 **$70–$100** 起步）。每天只设 $15 投欧美高客单很难跑出有效学习信号——因为按 $35 一条算，两三天才凑出 1 个转化，机器学习模型还没攒够信号周期就已经过期波动了。',
      ],
      callouts: [
        {
          kind: 'verified-2026',
          title: '2025–2026 Demand Gen 平台规则核实（VAC 退场与 GDN 开关变更）',
          body: '① VAC 已完成全面退场：Google 于 2025 年 4 月停止新建旧版视频行动广告（VAC），2025 年 7 月起陆续自动升级，并于 2026 年 4 月完成最终强制迁移。目前新建与维护全部统一在 Demand Gen 下进行。\n② 展示网络（GDN）控制位置变更：Google 已取消系列层级的 Google 展示网络独立开关，广告是否投放到第三方展示网站，现在完全由**广告组层级的“频道控制（Channel Controls）”**统一管辖。\n③ 注意：本课程所有后台图示均为「路径与结构示意」，Google Ads 界面菜单文案与排布可能随版本迭代微调。',
        },
      ],
    },
    {
      id: 'sec-4-2',
      title: '4.2 频道控制（Channel Controls）与附加线索表单配置',
      paragraphs: [
        '**关键防预算分散动作：用“频道控制”锁定纯 YouTube 版位！**\nDemand Gen 默认会同时把预算铺到 YouTube、Google Discover（信息流图文）和 Gmail 邮箱广告中，甚至延伸至第三方展示网络。在 **广告组（Ad Group）层级**找到 **频道控制（Channel Controls）**，将“自动选择”改为 **手动（Select specific channels）**，**仅勾选 YouTube（YouTube In-Stream 贴片 + YouTube In-Feed 信息流 + YouTube Shorts 竖屏）**，确保每一分钱都花在深度观看视频的高意向买家身上。',
        '● **双尺寸素材同传**：同一广告组内同时上传 **16:9 横屏主视频**（吃透桌面端与大屏深度调研流量）和 **9:16 竖屏剪辑版**（抢占高增长的 YouTube Shorts 流量）。',
        '● **挂载附加线索表单（Lead Form Asset）**：同步在系列层级附加一份精简 Google 站内表单，给手机端懒得跳转网页的买家提供一键留资入口，实现“独立站 + 站内表单”双网捕鱼。',
      ],
      diagramId: 'demand-gen-channel-mockup',
      callouts: [
        {
          kind: 'warning',
          title: '防坑提示：不要让纯图文素材混进你的 B2B 视频广告组',
          body: 'Demand Gen 允许同一系列同时上传图片和视频，虽然对部分电商品牌多格式混投能加量，但针对“靠 60 秒工业演示建立专业信任”的高客单 B2B 机械广告，如果不锁死纯 YouTube 视频版位，预算很容易被低门槛点击的 Discover 静态大图吸走，拉低后端销售有效率。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-4',
      title: '实操：7 步从零新建一个纯 YouTube 版位的 Demand Gen 广告系列',
      summary: '按以下顺序在 Google Ads 后台点选配置，每一步都核对清楚“不要漏改的默认项”。',
      steps: [
        {
          stepNumber: 1,
          title: '选择销售/潜客目标并清洗转化目标',
          detail:
            '点击蓝色 `+ 新建广告系列`，目标选择「潜在客户 (Leads)」。在转化目标列表中，仅保留你在第 2 章测通的 `Submit Lead Form`（独立站表单提交），把页面浏览、加购或无关点击从系列默认目标中移除。',
          menuPath: 'Google Ads → 广告系列 → + 新建广告系列 → 潜在客户 (Leads)',
        },
        {
          stepNumber: 2,
          title: '选择 Demand Gen（需求开发）系列并设定语言与地区',
          detail:
            '系列类型选择「需求开发 (Demand Gen)」。地区精确勾选目标出口国（如美国、德国、英国、澳大利亚等高客单市场），并把地理位置选项改为“身处目标地理位置的用户（Presence）”，避免预算流向仅仅搜过当地词的其他国家用户；语言选择英语（及对应本地语言如德语，若落地页与视频支持）。',
        },
        {
          stepNumber: 3,
          title: '配置出价策略与日预算底线',
          detail:
            '出价目标选「转化次数 (Conversions)」，冷启动前 2–4 周采用「尽可能提高转化次数 (Maximize Conversions)」，暂不填写 Target CPA。日预算设置为目标 CPA 的 2–3 倍（如 $70–$100/天）。',
        },
        {
          stepNumber: 4,
          title: '在广告组层级锁死“频道控制（Channel Controls）”',
          detail:
            '进入广告组设置 → 找到「频道控制 (Channel Controls)」→ 从默认的全频道自动选择切换为「手动选择」→ 只保留勾选 YouTube 下的 `In-Stream`（插播贴片）、`In-Feed`（信息流）和 `Shorts`（短视频），取消勾选 Discover、Gmail 与 Google Display Network。',
          menuPath: '广告组设置 → 频道控制 (Channel Controls) → 手动 → 仅勾选 YouTube 三项',
          tip: '这是整套实操中最容易忘掉的一步！切记它在“广告组层级”而非系列层级。以后每复制一个新的测试广告组，都要回头看一眼这里是不是仍只勾了 YouTube。',
        },
        {
          stepNumber: 5,
          title: '挂载第 5 章建好的意图受众，并关闭多余的“优化型定位”',
          detail:
            '在受众部分选入你建好的自定义搜索词受众或竞品 URL 受众（建议一个受众建一个独立广告组便于赛马对比）。在受众底部注意看「优化型定位 (Optimized Targeting)」开关：冷启动前期为了测试纯意图受众的真实精准度，建议先关闭扩量，跑出稳定 CPA 后再视情况单开一组测试扩量。',
        },
        {
          stepNumber: 6,
          title: '同组上传 16:9 横屏 + 9:16 竖屏双版视频与文案',
          detail:
            '新建视频广告 → 填入你的品牌频道中那条 45–90s 横屏主视频与 25–35s 竖屏 Shorts 视频链接；填写简明直击痛点的英文短标题、长标题与描述；CTA 按钮选 `Get Quote` 或 `Learn More`；最终到达网址填你在第 2 章做好的专属高转化落地页 URL。',
        },
        {
          stepNumber: 7,
          title: '挂载附加线索表单资产并提交审核',
          detail:
            '在系列或广告级资源中开启「附加线索表单 (Lead Form Asset)」，标题突出 `Get Spec Sheet & Factory Quote`，字段只设姓名、工作邮箱、电话号码与 1 个简单需求问题。检查无误后发布，通常几小时至 1 个工作日过审开始消耗。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '实战演练：如何从 Maximize Conversions 平稳切换到 Target CPA 而不把广告“憋死”？',
    context:
      '一家做工业包装产线的工厂按 $80/天 预算用 Maximize Conversions 跑了 18 天，一共积累了 26 个独立站真实询盘，过去 14 天的平均单条表单成本是 $42。老板觉得有点波动，想在后台直接把 Target CPA 设成 $25 压成本。',
    walkthrough: [
      '危险做法（错误）：直接一步把 Target CPA 填成 $25。由于低于系统历史均价 $42 近 40%，算法瞬间找不到符合 $25 预期的欧美工厂买家，第二天曝光断崖式下跌 85%，广告等于废掉。',
      '正确做法：先勾选 Target CPA 并按规则设成过去 14 天均价 $42 × 1.1 ≈ **$46**。跑 7 天稳定后，如果 7 天均值降到了 $38，再每次以 **10%–15%** 的小步幅温和下调（如 $46 → $41 → $36），同时保持日预算充裕。',
    ],
    whyItWorks:
      'Google 智能出价模型依赖连续稳定的竞价空间。设为过去 14 天均价的 1.1 倍可以平滑过渡出价模式、保住展示份额；随着系统持续收到增强型转化与 OCI 优质线索回传，实际成交均价自然会稳步下探，远比强行压低 Target CPA 卡死流量更有效。',
  },
  faq: [
    {
      question: '我们预算有限，每天只有 $15–$20，能先小跑着测试 YouTube Demand Gen 吗？',
      cause: '沿用 Facebook 低客单小预算每日 $10–$20 测品的习惯。',
      solution:
        '强烈不建议。欧美高客单 B2B 单条有效线索成本通常在 $15–$60，如果日预算只有 $15，系统好几天才能攒出 1 个转化信号，算法根本走不出学习期，数据全凭运气波动。如果预算确实紧张，宁可先集中把一周或两周预算合起来以 $70–$100/天 连续跑满关键测试期，或者先用 Search 再营销配合 Meta 攒第一批转化。',
    },
    {
      question: '如果挂载了 Google 站内“附加线索表单”，它和独立站落地页哪个更好？会不会抢流量？',
      cause: '担心两个表单同时存在会分散转化或让站内表单全是低质随手点击。',
      solution:
        '两者互补而非冲突。电脑端深度买家依然倾向点进独立站看详细参数和证书再填表；手机端看 Shorts 的买家懒得等网页加载时，站内表单能多捞回一部分原本会流失的线索。你只需要在 CRM 里分别打上来源标签对比有效率：如果发现站内表单垃圾线索多，在 Google 线索表单里多加 1 个必选的“采购设备型号/年采购预算”下拉筛选问题即可大幅提纯。',
    },
  ],
  summary: {
    keyTakeaways: [
      'Demand Gen（需求开发系列）已全面取代旧版 VAC，新建 Leads 系列时只保留“独立站表单提交”作为主转化目标。',
      '前 2–4 周用 Maximize Conversions 积累 15–30 个样本，跑稳后再设 Target CPA（过去 14 天均价 × 1.1）；日预算建议 ≥ 目标 CPA 的 2–3 倍（如 $70–$100/天）。',
      '务必在广告组层级打开 Channel Controls（频道控制），改为手动并仅勾选 YouTube（In-Stream + In-Feed + Shorts），防止预算分流到 Discover/Gmail。',
      '同组上传 16:9 横屏 + 9:16 竖屏双版视频，并挂载精简附加线索表单实现“独立站 + 站内表单”双网捕鱼。',
    ],
    nextStepHint: '系列骨架搭好之后，决定这笔广告费是精准打中欧美工厂主还是打偏给路人的关键，就是第 5 章的四大核武器级意图受众定向。',
  },
};
