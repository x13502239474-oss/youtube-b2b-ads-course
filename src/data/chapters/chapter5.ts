import type { ChapterData } from '../../types/course';

export const chapter5: ChapterData = {
  id: 'ch-5',
  number: 5,
  slug: 'four-intent-audiences',
  stageId: 'stage-3',
  title: 'YouTube B2B 四大核武器级意图受众定向',
  subtitle: '在受众群体管理器搭建 Google 搜索词截流、竞品官网网址截流、In-Market 与全网再营销/类似受众',
  readTimeMinutes: 12,
  deliverable: '在受众群体管理器建齐 4 套 B2B 核心受众，并在 Demand Gen 下分广告组独立赛马测试',
  learningObjectives: [
    '掌握在 Google Ads「受众群体管理器（Audience Manager）」创建自定义细分受众（Custom Segments）的完整路径。',
    '学会配置“Google 搜索词截流受众”：用 30–50 个强采购意向英文长尾词，以搜索广告 20%–40% 的超低点击价截流精准买家。',
    '搞懂“竞品网址截流受众”的真实原理与实操填法（10–15 个全球头部竞品官网与权威 B2B 目录站 URL）。',
    '学会用 In-Market 商业采购受众稳健扩量，并用全网再营销 + Demand Gen 2.5% 窄范围 Lookalike 完成 5–8 次触达临门收割。',
  ],
  foundations: {
    intro: [
      '在 Facebook 上做 B2B 投流，你往往只能选“对制造业、机械工程感兴趣”这种宽泛的兴趣标签；而在 YouTube 背后的 Google Ads 后台里，你握有其他任何社交平台都不具备的“意图雷达”——Google 每天处理着全球买家在搜索框里输入的真实采购词和他们点击访问过的竞争对手网站。',
      '很多外贸新手投 YouTube 之所以觉得“烧钱没效果”，就是因为建系列时直接选了宽泛主题或兴趣人群，结果广告全放给了爱看“DIY 机械小发明”的普通网友。这一章我们把四套最核心的受众一一拆透。',
    ],
    concepts: [
      {
        term: '自定义细分受众（搜索词）',
        enTerm: 'Custom Segments — People who searched for any of these terms on Google',
        plainExplain:
          '你在后台填进去 30–50 个英语采购长尾词，Google 就会把近期在 Google 搜索引擎上搜过这些词的用户圈成一包人群，等他们上 YouTube 看视频时把你的广告推过去。',
        whyItMatters:
          '这是整套打法的第一核武器！不需要跟同行在搜索首页抢 $12 一次的竞价，就能用极低成本抓住昨天刚搜过你设备的真人买手。',
      },
      {
        term: '自定义细分受众（竞品网址）',
        enTerm: 'Custom Segments — People who browse websites similar to',
        plainExplain:
          '你填入 10–15 个欧美头部竞争对手官网或垂直行业 B2B 目录站网址，Google 会定位与这些网站访客具有高度相似浏览兴趣和行为特征的人群。',
        whyItMatters:
          '要注意一个常见误解：这**不是**“把视频广告直接贴到竞品网页里去”，而是借助 Google 的全网浏览画像能力，把那些经常研究竞争对手官网的采购经理，在他刷 YouTube 时直接用你的工厂对比视频截流过来。',
      },
      {
        term: '有购买意向受众（In-Market）',
        enTerm: 'In-Market Audiences',
        plainExplain:
          'Google 系统根据用户近期的搜索、点击和比价行为，预先打包好的“近期正在积极购买某类商业设备/服务”的官方人群包。',
        whyItMatters:
          '受众池比自定义长尾词更大且自带官方商业行为背书，非常适合当搜索词组跑满预算后用来横向扩量。',
      },
      {
        term: '2.5% 窄范围类似受众（Lookalike）',
        enTerm: 'Demand Gen Lookalike Segments (2.5% Narrow)',
        plainExplain:
          'Demand Gen 独有的类似受众功能：你上传一份包含真实成交老客户或高意向老买家邮箱的种子名单，让 Google 在目标国家里挑选特征最接近的前 2.5% 极窄人群。',
        whyItMatters:
          '比例越窄（2.5% Narrow）越精准，适合高客单 B2B 避免泛流量稀释。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-5-1',
      title: '5.1 四大核武器级意图受众全景矩阵',
      paragraphs: [
        '在 Google Ads 后台 **工具（Tools）→ 受众群体管理器（Audience Manager）** 提前搭建以下四套受众，并在 Demand Gen 中 **按不同广告组独立测试**（千万不要把四套受众全塞进同一个广告组里！分广告组赛马才能看清到底是搜索词受众转化最好，还是竞品网址受众成本最低）：',
      ],
      table: {
        caption: 'YouTube 高客单 B2B 四大意图受众搭建路径与战略定位矩阵',
        headers: ['受众类型', '后台搭建路径与实操填法', '精准度与核心威力'],
        rows: [
          [
            '1. 搜索意图受众\n(Custom Segments — 搜索词)',
            '新建自定义细分受众 → 选 “在 Google 上搜索过以下任意字词的用户” → 填入 30–50 个强采购意向英文长尾词（如 fiber laser cutting machine manufacturer、industrial chiller wholesale price、buy prefab steel warehouse）',
            '★★★★★（核武器首选）\n以搜索广告 20%–40% 的超低点击价，截流昨天刚搜过你产品的精准买家！',
          ],
          [
            '2. 竞品网址截流受众\n(Custom Segments — 网站)',
            '新建自定义细分受众 → 选 “浏览与以下网站类似网站的用户” → 填入 10–15 个全球头部竞品官网、行业权威 B2B 目录站 URL',
            '★★★★★（极高意向）\n把正在逐家调研竞争对手官网的采购经理，直接用你的车间对比视频截流过来！',
          ],
          [
            '3. 有购买意向受众\n(In-Market Audiences)',
            '直接勾选 Google 官方商业采购人群包（如 Commercial & Industrial Machinery、Construction Equipment、Business Services）',
            '★★★★（稳健扩量池）\n受众池大且自带近期商业行为背书，适合搜索词组跑满后横向放量。',
          ],
          [
            '4. 全网再营销 & 类似受众\n(Retargeting & Lookalike)',
            '打包 Google 搜索广告进站访客 + 独立站高停留访客 + YouTube 频道观看者 做再营销；上传老客户邮箱建 Demand Gen 2.5% 窄范围 Lookalike',
            '★★★★★（临门一脚收割）\n高客单买家平均需 5–8 次触达才发询盘，再营销可把 ROI 直接拉高 1 倍！',
          ],
        ],
      },
      diagramId: 'four-audiences-matrix',
    },
    {
      id: 'sec-5-2',
      title: '5.2 搜索词受众选词铁律与再营销“5–8 次触达”逻辑',
      paragraphs: [
        '搭建第 1 类“搜索意图受众”时，新手最容易犯的错是只填 3–5 个宽泛大词（比如 `laser machine`、`CNC`）。这样词太少导致受众池过窄跑不出量，或者搜 `CNC toy` 的手工爱好者也混进来了。',
        '正确填法必须满足 **“30–50 个强商业采购意图长尾词”**：每个词里尽量包含采购后缀或工业规格词（如 `manufacturer`、`supplier`、`factory price`、`wholesale`、`industrial`、`commercial`、`for sale`、`quote`、`3000w`、`5-axis`）。这类词一搜出来，90% 以上是真正的厂长、采购或项目工程商。',
        '同样，第 4 类“全网再营销”之所以威力极大，是因为 **高客单买家平均需要 5–8 次触达才会发出正式询盘**。当买家昨天点过你的搜索广告没填表、或者在独立站看参数停留了 2 分钟却因为开会关掉网页，今天他在 YouTube 再次看到你们工程师真实车间试机的再营销视频时，信任临界点就会被瞬间击穿，往往直接回来提交询盘（这也是为什么实操中再营销能把整体 ROI 拉高一倍）。',
      ],
      callouts: [
        {
          kind: 'tip',
          title: '补充细节：搜索词 + 竞品 URL 要分开建包，不要混在一个 Custom Segment 里！',
          body: '在 Google Ads 自定义细分受众创建界面，系统允许你既填搜索词又填网站 URL；但在 B2B 实战中，强烈建议分别建两个独立的受众包并在 Demand Gen 里分两个广告组赛马。因为不同行业表现差异很大——有的机械厂搜索词组 CPA 只有 $35，有的冷门定制品反而是竞品官网 URL 组更容易出大单，分开设组才能精准加减预算。',
        },
        {
          kind: 'verified-2026',
          title: '关于自定义受众“浏览类似网站”和客户名单匹配的机制提示',
          body: 'Google Ads 自定义细分受众中的网站输入项为“浏览与所列网站类似的网站的用户（Browse websites similar to）”，代表兴趣与主题相近的访客画像，而非定向竞品网站站内广告位。此外，使用老客户邮箱创建再营销/客户匹配（Customer Match）与 2.5% Lookalike 时，账户需满足 Google Ads 政策合规与最低消费门槛要求，且上传的邮箱名单会自动在本地经过 SHA-256 哈希处理。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-5',
      title: '实操：在受众群体管理器一次性建好这 4 套 B2B 受众包',
      summary: '先集中建好受众资产库，再去第 4 章的 Demand Gen 系列里分广告组挂载测试。',
      steps: [
        {
          stepNumber: 1,
          title: '进入受众群体管理器搭建第 1 套：搜索意图受众',
          detail:
            '打开 Google Ads → 工具 (Tools) → 共享库 / 受众群体管理器 (Audience Manager) → 切换到「自定义细分受众 (Custom Segments)」→ 点击 `+` → 命名 `B2B-SearchIntent-30to50Words` → 选择单选按钮 **“在 Google 上搜索过以下任意字词的用户”** → 粘贴准备好的 30–50 个强采购英文长尾词并保存。',
          menuPath: '工具 (Tools) → 受众群体管理器 → 自定义细分受众 (Custom Segments) → +',
        },
        {
          stepNumber: 2,
          title: '搭建第 2 套：竞品网址截流受众',
          detail:
            '再次新建自定义细分受众 → 命名 `B2B-CompetitorURLs-15` → 选择 **“浏览与以下网站类似网站的用户”** → 填入 10–15 个全球头部竞品官网域名（例如美国/德国本土老牌厂家、一线行业 B2B 垂直目录页 URL），检查右侧系统预估受众规模是否健康后保存。',
        },
        {
          stepNumber: 3,
          title: '配置第 3 套：In-Market 商业采购受众包（备好扩量）',
          detail:
            '直接在 Demand Gen 新建第三个扩量广告组时，在受众浏览栏选择「有购买意向的受众 (In-Market)」，搜索并勾选贴合你设备的官方类目（如 `Commercial & Industrial Machinery`、`Construction Equipment`、`Business Services`）。',
        },
        {
          stepNumber: 4,
          title: '搭建第 4 套：全网再营销人群 & 2.5% Lookalike',
          detail:
            '在受众群体管理器 →「您的数据细分群体 (Your data segments)」中分别创建：① 过去 30–90 天独立站访客（含高停留用户，排除已跳转 `/thank-you` 的已留资客户）；② YouTube 品牌频道视频观看者；③ 上传历史老客户/A 类询盘邮箱名单（Customer Match）。随后在「自定义/类似细分受众」中基于高质量老客户名单生成 Demand Gen **2.5% Narrow（窄范围）Lookalike**。',
          tip: '再营销列表记得一定要把“已经提交过询盘（访问过 `/thank-you`）的人”做排除！否则客户已经跟你们业务员对接了，每天刷 YouTube 还看到你的首单邀约广告，既浪费钱又显不专业。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '实战赛马：如何给一个日预算 $100 的新账户分配广告组受众？',
    context:
      '假设你刚起步投欧美市场，每天总共只有 $100 预算（注意：不要建 5 个广告组每个分 $20，否则每个组都吃不饱学习信号！）。',
    walkthrough: [
      '起盘前 14 天：先只开 **2 个核心广告组** 在同一个 $100 日预算的 Demand Gen 系列里赛马——组 1 放「40 个 Google 搜索词受众」，组 2 放「12 个欧美竞品官网 URL 受众」。',
      '当累计跑出 20+ 条询盘且独立站积累了上千名访客后：再新增组 3 专门跑「全网再营销（独立站访客 + 频道观看者，排除已成交/已填表）」；如果想把日预算从 $100 扩到 $250+，再上线组 4「In-Market + 2.5% Lookalike」横向扩量。',
    ],
    whyItWorks:
      '有限预算集中投在意向浓度最高的两大核武器受众（搜过你产品的词 + 看过竞品官网的人）上，能最快跑通前 15–30 个转化样本；等再营销池子和客户种子数据攒起来，再用组 3 收割反复调研未留资买家、用组 4 放量，节奏稳健不烧冤枉钱。',
  },
  faq: [
    {
      question: '竞品网址里能填 Alibaba.com 或 Amazon.com 吗？',
      cause: '想偷懒直接填全球综合大平台，指望覆盖全部采购商。',
      solution:
        '千万不要填综合型泛电商平台（如 Amazon 或 Alibaba 首页）！因为每天逛这些站的人 99% 是普通消费者或各种不相干品类的杂货买家，填进去受众画像直接废掉。一定要填与你产品**高度垂直一致**的欧美竞品独立官网、或垂直细分行业的专业采购目录站特定页面。',
    },
    {
      question: '我只填了 15 个搜索词，系统提示受众规模太小（Too small）怎么办？',
      cause: '长尾词数量不够，且没有覆盖足够多同义表达。',
      solution:
        '按本手册标准扩展到 **30–50 个（甚至 50+ 个）**英文搜索词！除了核心设备词（`fiber laser cutting machine manufacturer`），还可以补充不同功率/尺寸表达、应用材料词（`sheet metal laser cutter supplier`）、配件替换词和问题词，同时保持每个词都带有 B2B 工业采购语境。',
    },
  ],
  summary: {
    keyTakeaways: [
      '在受众群体管理器中分建四套核心受众，并在 Demand Gen 下分广告组独立赛马测试，切忌混成一锅粥。',
      '搜索意图受众（30–50 个强采购英文长尾词）与竞品网址截流受众（10–15 个垂直竞品官网/目录站）是起盘首选的五大星核武器。',
      'In-Market 商业采购包适合搜索词跑满后稳健扩量。',
      '全网再营销（搜索进站访客 + 独立站高停留 + YouTube 观看者，排除已留资）与 2.5% 窄范围 Lookalike 用于收割 5–8 次触达周期的犹豫大买家。',
    ],
    nextStepHint: '受众和广告全开跑之后，最怕遇到“儿童动画和游戏直播把预算吸干”的黑洞。第 6 章我们将给出上线必做的防烧钱封堵清单与四维核心指标诊断矩阵。',
  },
};
