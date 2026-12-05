import type { ChapterData } from '../../types/course';

export const chapter2: ChapterData = {
  id: 'ch-2',
  number: 2,
  slug: 'enterprise-infra-tracking',
  stageId: 'stage-1',
  title: 'Google Ads 企业基建、频道关联与增强型转化',
  subtitle: '开立稳固企业户、搭建专业英文 YouTube 品牌频道，并配置高转化落地页与 GCLID 离线大单回传（OCI）',
  readTimeMinutes: 14,
  deliverable: '完成 Google 企业户开户、官方品牌频道双向关联、首屏 4 要素落地页上线，以及 GTM + 增强型转化 + OCI 追踪链路',
  learningObjectives: [
    '搞清为什么外贸 B2B 必须找官方一代开 Google Ads 企业户，避开个人户“规避系统（Circumventing Systems）”封户雷区。',
    '学会零基础配置英文官方 YouTube 品牌频道（含 YouTube Studio 频道基础自定义与投前 10–15 条原生视频矩阵），并完成与 Google Ads 的双向关联。',
    '严格按“首屏 4 要素 + 3 秒加载”标准搭建或改造独立站落地页，避免高价买来的 YouTube 流量在网页端白白流失。',
    '看懂 GTM 基础转化、Enhanced Conversions（SHA-256 哈希回传）以及离线转化导入（OCI / GCLID）三层追踪如何协同训练 Google AI 去找会签大单的老板。',
  ],
  foundations: {
    intro: [
      '很多工厂老板拍好了视频就急着充钱开跑，结果一周后要么广告账户无缘无故被永久封停，要么后台显示“转化很少”但业务员其实在邮箱/WhatsApp 里收到了几条线索——Google AI 根本不知道哪条点击带来了真正签约的大单，于是继续往低质量人群里瞎投。',
      '第 2 章要解决的就是“地基工程”。无论你是第一次接触 Google Ads、还是还没注册过 YouTube 品牌频道的零基础人员，只要按顺序把企业账户、品牌频道、高转化落地页和三层数据追踪搭牢，后面的视频起盘才能越跑越准。',
    ],
    concepts: [
      {
        term: '官方一代与 Google 企业户',
        enTerm: 'Authorized Premier Partner Agency Account',
        plainExplain:
          '指通过 Google 在中国区官方授权的一级代理商提交公司营业执照与英文独立站申请开设的企业广告账户，而不是自己用个人 Gmail + 国内双币信用卡随便注册的“个人户”。',
        whyItMatters:
          '个人户极易因信用卡归属、IP 波动或独立站条款不规范触发“规避系统（Circumventing Systems）”永久封户，申诉极难；企业户账户权重高、支持对公转账，且代理商能提前帮你做官网合规预审。',
      },
      {
        term: 'GTM（Google 代码管理器）',
        enTerm: 'Google Tag Manager',
        plainExplain:
          '一个免费的代码安装工具。你只需要让建站人员在独立站里嵌入一段 GTM 容器代码，以后要在网站上加 Google 广告追踪、统计按钮点击或表单提交，都直接在 GTM 后台点鼠标配置，不用每次都找程序员改网站源码。',
        whyItMatters:
          '它是所有网页转化追踪（如提交询盘跳转到 `/thank-you` 感谢页）的标准化中控台。',
      },
      {
        term: '增强型转化（潜在客户版）',
        enTerm: 'Enhanced Conversions for Leads',
        plainExplain:
          '当买家在你的网站表单填完邮箱和手机号后，系统在本地把这些隐私信息用 SHA-256 算法单向加密成一串不可逆的乱码（哈希值），再安全回传给 Google Ads。',
        whyItMatters:
          '如今 Safari、Chrome 等浏览器对第三方 Cookie 限制越来越严格，买家还经常“手机上看广告、电脑上填表”。单靠 Cookie 会丢掉大量归因，加上哈希邮箱/手机号匹配后，跨设备追踪准确度会大幅回升。',
      },
      {
        term: 'GCLID 与离线转化导入（OCI）',
        enTerm: 'Google Click ID & Offline Conversion Import',
        plainExplain:
          'GCLID 是 Google 广告在买家点击视频链接那一刻自动拼接在落地页网址末尾的一串专属身份证号（例如 `?gclid=Cj0KCQ...`）。OCI 就是把“线上留资后，经过业务员线下沟通确认是 A 类真买家甚至已签合同”的 GCLID，反向导回 Google Ads 后台。',
        whyItMatters:
          '没有 OCI 时，Google AI 只知道“有人填了表”，分不清填表的是印度学生还是德国工厂老板；跑通 OCI 后，AI 会主动放弃爱乱填表的低质人群，专门去全网捕捞会真正签约的大客户。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-2-1',
      title: '2.1 Google Ads 企业户开户与官方品牌频道搭建',
      paragraphs: [
        '1. 优先通过官方一代开 Google Ads 企业户：个人户极易因信用卡风控或网站细节触发“规避系统（Circumventing Systems）”永久封户；找中国区官方授权代理商提交营业执照与英文独立站开企业户，账户权重极高、支持对公打款与官方合规预审。',
        '2. 打造专业英文 YouTube 官方品牌频道：很多传统外贸厂把 YouTube 账号当成临时放广告视频的仓库，频道里只有 1 条广告片、没有头像也没有简介。当欧美大买家看到你的广告后点击频道主页想确认公司真实性，看到一个空壳频道会立刻产生戒心。因此开投前必须把头像设为清晰品牌 Logo，横幅 Banner 醒目标注主营设备、认证资质与官网网址。',
        '在视频储备上，开投前至少上传 10–15 条原生专业视频，内容涵盖 5 类硬核素材：设备高速运行演示、核心部件拆解、车间产线全景、安装调试教程、海外客户发货实景，形成完整专业内容阵地。同时建议在 YouTube Studio（创作者工作室）的「自定义 → 基本信息」中完善全英文公司介绍、官方邮箱与独立站外链，并在「品牌」标签页设置好头像、横幅和视频右下角品牌水印（注意：YouTube Studio 菜单名称可能随界面更新略有调整，核心入口均在左侧栏“自定义/Customization”下）。',
        '3. 完成账户双向关联：在 Google Ads 后台 → 工具（Tools）→ 已关联的账号（Linked Accounts）→ 找到 YouTube 并关联你的品牌频道。只有双向确认关联后，才能把频道观看者打包成再营销受众，并获取频道互动数据回传。',
      ],
      callouts: [
        {
          kind: 'tip',
          title: '补充说明：为什么必须使用“品牌账号（Brand Account）”而非个人 Google 号频道？',
          body: '如果你用外贸经理的个人 Gmail 直接建普通频道，后续换员工或请代运营操作时极易卡在权限交接和二次验证上；在 YouTube 设置中新建“品牌账号”后，可像管理企业资产一样安全授权多个团队成员担任管理员或编辑者。',
        },
      ],
    },
    {
      id: 'sec-2-2',
      title: '2.2 高转化独立站落地页（YouTube 首选承接核心）',
      paragraphs: [
        'YouTube 采购商多在电脑端或深度调研状态下点击广告，专属独立站落地页（Landing Page）是转化成败的关键。很多工厂把广告直接指向花里胡哨的网站首页或“About Us”，买家点进来半天找不到询盘表和设备规格，几秒钟就关掉了。',
        '上线前必须确保落地页首屏（即访客不向下滚动鼠标或手机屏幕就能立刻看到的第一眼区域）同时包含以下 4 个核心要素，且手机与电脑端打开速度必须控制在 3 秒以内：',
      ],
      bullets: [
        '1. 精准价值主张大标题：与视频广告承诺完全一致（例如 `Industrial 5-Axis CNC Routers — Direct From ISO-Certified Factory`），让买家一秒确认“没点错地方”。',
        '2. 核心产品实景图 / 30 秒静音自动循环运行动图：第一时间确认设备型号与工业级做工质感。',
        '3. 权威信任背书墙：把 CE / UL / ISO9001 认证图标、服务国家数量、合作客户或国际展会实拍缩略图放在首屏醒目位置。',
        '4. 首屏免滚动可见的极简询盘表：表单字段严控在 4–5 项以内（例如 `Name`、`Business Email`、`Phone/WhatsApp`、`Material/Spec Requirement`），提交按钮文案必须使用具体利益词（如 `Get Free Quote & Spec Sheet`），绝不用冷冰冰的 `Submit`。',
      ],
      diagramId: 'landing-page-wireframe',
    },
    {
      id: 'sec-2-3',
      title: '2.3 转化追踪、增强型转化与离线大单回传（OCI）',
      paragraphs: [
        '1. GTM 部署基础转化：通过 Google Tag Manager 安装 Google Tag，将独立站提交表单后跳转到的感谢页（`/thank-you`）设为主要转化目标 `Submit Lead Form`；同时把点击悬浮 WhatsApp 图标或复制官方邮箱设为辅助转化（Secondary Conversion），防止把“点了一下图标但没发消息”算成主要出价优化目标。',
        '2. 务必开启增强型转化（Enhanced Conversions for Leads）：将访客填表输入的邮箱与手机号经 SHA-256 哈希加密后安全回传给 Google，在 Cookie 受限环境下大幅提升跨设备归因精准度。',
        '3. 高阶核武器 · 离线转化导入（Offline Conversion Import, OCI）：在网站表单中用隐藏字段（Hidden Field）自动抓取访客 URL 中的 `GCLID`（Google 点击 ID）存入公司 CRM 或外贸线索表格；每周将业务员人工判定为“A 类有效大单”或“已签约成交”的 GCLID 回传给 Google Ads！一旦跑通 OCI，Google AI 将彻底抛弃低质点击，专门去全网精准捕捞“最终会签大合同”的企业老板。',
      ],
      diagramId: 'tracking-oci-arch',
      callouts: [
        {
          kind: 'verified-2026',
          title: '2025–2026 Google Ads 官方追踪与 API 规则核实',
          body: '① 双轨合流最佳实践：目前 Google 官方建议不要把 GCLID 离线导入和增强型转化拆成非此即彼，而是在同一条离线转化上传记录中同时包含 GCLID 与 SHA-256 哈希后的邮箱/手机号——系统优先用确定性的 GCLID 精准归因，当 GCLID 因隐私浏览器丢失时自动用哈希身份兜底匹配。\n② 接口迁移提醒：若企业通过研发将 CRM（如 HubSpot / Salesforce / 自研系统）自动对接回传 OCI，Google 已将旧版 Google Ads API 上传链路迁移至全新的 **Data Manager API**（人工在后台定时上传 CSV 表格则仍可通过界面操作）。\n③ 欧洲隐私合规：投放德国等欧盟/EEA 市场并启用增强型转化时，独立站需配合部署 Consent Mode v2 隐私同意横幅。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-2-channel',
      title: '实操一：从零搭建 YouTube 官方品牌频道并与 Google Ads 关联',
      summary: '适合完全没有做过 YouTube 的外贸企业，按以下 5 步即可完成账号资产合规搭建。',
      steps: [
        {
          stepNumber: 1,
          title: '申请 Google Ads 企业户并完成独立站预审',
          detail:
            '联系 Google 中国区官方授权一级代理商，提供公司营业执照、英文独立站域名及联系人信息。在开户前先检查网站底部的 Privacy Policy（隐私政策）、Terms of Service、真实工厂地址与联系方式是否完整，避免触发广告拒登或规避系统风险。',
        },
        {
          stepNumber: 2,
          title: '创建 YouTube 品牌频道并完善英文门面',
          detail:
            '用企业主 Google 账号登录 YouTube，创建一个 Brand Account（品牌账号）。进入 YouTube Studio → Customization（自定义），上传清晰的品牌 Logo 头像，上传注明主营设备+认证+官网域名的横幅 Banner，并填写全英文品牌介绍与联系邮箱。',
          menuPath: 'YouTube Studio → 自定义 (Customization) → 品牌 / 基本信息',
        },
        {
          stepNumber: 3,
          title: '上传投前 10–15 条原生工业实力视频',
          detail:
            '分批上传：设备高速加工实拍、核心进口零部件拆解、车间产线全景、安装调试教程、海外集装箱发货实景。标题用标准英文型号+核心工艺命名，描述栏附上独立站产品页链接与官方报价邮箱。',
          tip: '如果暂时只有 3–5 条精拍，也可以先用手机稳定器在车间补拍几段真实发货、出厂质检和产线巡检竖屏/横屏原片凑齐 10 条阵地内容，真实感比炫酷特效更打动 B2B 买家。',
        },
        {
          stepNumber: 4,
          title: '在 Google Ads 后台完成双向关联',
          detail:
            '进入 Google Ads 后台 → 左侧菜单「工具 (Tools)」→「已关联的账号 (Linked Accounts)」→ 找到「YouTube」→ 点击管理与关联 → 输入你的品牌频道网址并确认，接着在 YouTube Studio 的通知/权限弹窗中点击批准关联。',
          menuPath: 'Google Ads → 工具 (Tools) → 已关联的账号 (Linked Accounts) → YouTube',
        },
      ],
    },
    {
      id: 'prac-2-tracking',
      title: '实操二：部署 GTM、增强型转化与 GCLID 抓取（OCI 底座）',
      summary: '把下面这份配置清单直接交给你们的建站/独立站运营同事逐项勾兑测试。',
      steps: [
        {
          stepNumber: 1,
          title: '安装 GTM 并设置表单提交主转化',
          detail:
            '在独立站全站 `<head>` 和 `<body>` 安装 GTM 容器代码；在 Google Ads 后台「目标 → 转化 → 摘要」新建网站转化操作 `Submit Lead Form`（类别选提交潜在客户表单，设为“主要操作”），并在 GTM 中通过 Google Tag 绑定 `/thank-you` 感谢页 URL 触发器。',
          menuPath: 'Google Ads → 目标 (Goals) → 转化 (Conversions) → 新建转化操作',
        },
        {
          stepNumber: 2,
          title: '开启增强型转化（Enhanced Conversions for Leads）',
          detail:
            '在 Google Ads 转化设置中勾选开启“增强型转化”，并在 GTM 的 Google Ads 转化代码或表单监听变量里，把表单中的 Email 和 Phone 字段绑定到用户提供的数据（User-Provided Data），Google Tag 会自动进行 SHA-256 哈希加密后回传。',
        },
        {
          stepNumber: 3,
          title: '给落地页表单加上 GCLID 自动捕获隐藏字段',
          detail:
            '让建站人员在独立站落地页添加一段轻量脚本：当网址里带有 `?gclid=...` 时，先把 GCLID 存入浏览器 `localStorage` 或 Cookie（防止客户在站内点别的页面后参数丢失），再自动填入询盘表单的隐藏字段 `gclid` 中，随客户姓名、邮箱一起写进公司 CRM 或外贸后台。',
          tip: '上线前一定要自己在浏览器地址栏加一个测试后缀 `?gclid=test_12345`，提交一次测试表单，确认收到的后台询盘邮件或 CRM 记录里真的带出了 `test_12345`。',
        },
        {
          stepNumber: 4,
          title: '建立每周五固定 OCI 离线回传习惯',
          detail:
            '业务主管每周五从 CRM 导出过去 7 天内人工核实为“A 类有效工厂买家”或“已签约成交”的线索（含 GCLID、转化时间、预估/真实合同金额，以及哈希邮箱/手机号），通过 Google Ads「目标 → 转化 → 上传」导入或经 Data Manager API 自动同步回传。',
          menuPath: 'Google Ads → 目标 (Goals) → 转化 (Conversions) → 上传 (Uploads)',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '实战对比：为什么改了落地页和跑通 OCI 后，同样预算的询盘质量翻倍？',
    context:
      '一家做大型光伏支架与钢结构厂房的出口企业，最开始直接用英文官网首页承接 YouTube 广告，表头有 9 个菜单栏、表单藏在最底部且要填 10 项公司资料，后台只统计“点击按钮”。结果跑了一个月，广告带来了不少非洲和南亚个人建房问价，欧美大工程商寥寥无几。',
    walkthrough: [
      '改造动作 1：用专门的独立落地页替换官网首页，去掉顶部复杂导航，首屏只放“欧美工业钢结构厂房交钥匙方案”大标题、车间实景动图、CE/ISO 证书以及 4 字段极简询盘表。',
      '改造动作 2：加入 GCLID 隐藏字段和增强型转化，并把业务员判定为“欧美采购经理/面积超 2,000 平米”的 A 类询盘每周五导入 Google Ads（OCI）。',
      '变化结果：3 周后系统自动减少了对非目标个人询盘的展示，把预算集中投向了高概率转化成 A 类询盘的欧美建筑工程承包商人群。',
    ],
    whyItWorks:
      'Google 的机器学习本质上是“你喂给它什么信号，它就去全网找什么人”。当你只喂给它“网页点击”，它就找最爱乱点网页的人；当你通过 OCI 喂给它“真正能成交的欧美厂房业主 GCLID”，它就会沿着这群人的特征模型精准放量。',
  },
  faq: [
    {
      question: '我们暂时没有专门的 CRM 系统，人工用 Excel 记录客户能跑 OCI 离线回传吗？',
      cause: '误以为 OCI 必须购买昂贵的 Salesforce / HubSpot 才能使用。',
      solution:
        '完全可以用人工表格起步。只要独立站表单（如 WordPress Contact Form 7 / WPForms / Shopify 表单或自定义表单）把隐藏字段 `gclid` 一起发到你的收件箱或导出表格里，每周五把标记为 A 类有效买家的那几行按 Google 官方 CSV 模板整理后手动上传后台即可。',
    },
    {
      question: '为什么不建议直接在 Google Ads 个人户里用国内信用卡充值投放？',
      cause: '不了解 Google 针对新注册个人账户的高敏感风控策略。',
      solution:
        '海外 B2B 企业通常面临跨区域登录、高客单网站合规审查和品牌词校验，个人户一旦触发“规避系统（Circumventing Systems）”或可疑付款政策，往往直接永久封户且关联域名受损。找官方一代开企业户是最稳妥的零风险起步方式。',
    },
    {
      question: '独立站落地页加载速度一定要控制在 3 秒以内吗？车间视频那么大放上去会不会很卡？',
      cause: '直接把几十 MB 的原始 MP4 视频文件嵌进网页首屏自动播放。',
      solution:
        '千万不要把未经压缩的高码率大视频直接塞进首屏！首屏动图建议压缩成 1–3MB 以内的轻量 MP4 循环片段或 WebP 动图，并开启 CDN 加速（如 Cloudflare），主展示视频则可以延迟加载或放在下方板块，确保海外买家在 3 秒内看到标题和询盘表。',
    },
  ],
  summary: {
    keyTakeaways: [
      '通过官方一代开立 Google Ads 企业户，避开个人户“规避系统”封户雷区。',
      '英文 YouTube 品牌频道投前需具备 Logo、标注主营业务/认证/官网的 Banner 及 10–15 条真实工业视频，并与 Google Ads 双向关联。',
      '高转化落地页首屏必须 3 秒内打开，且免滚动可见“一致大标题 + 实景图/30s静音循环 + 认证背书墙 + 4–5 项极简表单”。',
      '用 GTM + 增强型转化（SHA-256）+ OCI（GCLID + 哈希身份双轨上传）形成闭环，教 Google AI 只去找真正会签约的大客户。',
    ],
    nextStepHint: '账户、频道和追踪底座搭好后，第 3 章我们将进入最决定花钱效率的内容核心：用 Google 官方验证的 ABCD 黄金框架，拍出前 5 秒就能精准劝退路人、60 秒打动欧美买家的 B2B 视频。',
  },
};
