import type { StageMeta } from '../types/course';

export const COURSE_META = {
  seriesCode: 'OVERSEAS PAID MEDIA PLAYBOOK · VOL. 03 — YOUTUBE & GOOGLE ADS',
  title: 'YouTube 高客单 B2B 投流实战课程',
  subtitle:
    '面向工业机械、整厂解决方案与高端定制出口企业的“意图截流”获客 SOP（四阶段 · 七大核心章节 · 从 Google 企业户、ABCD 视频、Demand Gen 到搜索词/竞品截流与 30 天实盘复盘）',
  targetAudience: '中大型机械设备厂、工业自动化/光伏储能、工程建材、高客单 OEM/ODM 企业',
  bestOrderValue: '平均首单 $5,000 – $500,000+，或具备高复购价值的长周期 B2B 供应链合作',
  coreWeapon: 'Demand Gen（YouTube 贴片 / 信息流 / Shorts）+ Google 搜索词 / 竞品网址自定义意图定向',
  positioningSummary:
    '如果说 TikTok 是“短视频爆发种草”、Facebook 是“社交信息流稳盘”，那么背靠全球第一大搜索引擎 Google 生态的 YouTube，就是海外高客单 B2B 采购决策的终极信任收割机。本课程带你用相当于 Google 搜索广告约 20%–40% 的点击成本，精准截流正在调研你产品与竞争对手的欧美工厂主和采购总监。',
};

export const COURSE_STAGES: StageMeta[] = [
  {
    id: 'stage-1',
    order: 1,
    badge: '第一阶段 · 基建追踪',
    title: '基础准备与精准追踪基建',
    subtitle: '打通 Google 跨屏意图数据、高转化落地页与服务端转化回传，奠定高客单成交底座',
    goal: '明确 YouTube 适配客单价与跨屏意图优势；完成 Google 企业户开户、官方品牌频道绑定、高转化落地页首屏与 GTM + Enhanced Conversions + OCI 配置。',
    chapterSlugs: ['why-youtube-b2b', 'enterprise-infra-tracking'],
  },
  {
    id: 'stage-2',
    order: 2,
    badge: '第二阶段 · 视频起盘',
    title: 'ABCD 爆款视频与 Demand Gen 后台实操',
    subtitle: '用 45–90 秒专业演示建立跨国大单信任，精准掌控 Demand Gen 频道与出价',
    goal: '利用前 5 秒免费跳过机制自然过滤非目标人群；按 ABCD 结构拍出 45–90 秒横屏 + 25–35 秒 Shorts 双版视频；完成 Demand Gen 搭建与仅限 YouTube 版位锁定。',
    chapterSlugs: ['abcd-video-framework', 'demand-gen-setup'],
  },
  {
    id: 'stage-3',
    order: 3,
    badge: '第三阶段 · 意图定向',
    title: '核武器级“意图定向”与防烧钱优化',
    subtitle: '截流 Google 搜索词与竞品官网访客，彻底封堵儿童动画与游戏频道无效消耗',
    goal: '建好 Google 搜索词截流、竞品官网 URL 截流、In-Market 与再营销四套受众；封堵游戏/动画/App 垃圾展位；掌握 View Rate / CPV / CTR / CVR 四维优化。',
    chapterSlugs: ['four-intent-audiences', 'anti-waste-optimization'],
  },
  {
    id: 'stage-4',
    order: 4,
    badge: '第四阶段 · 大单复盘',
    title: '高客单线索跟进与 30 天实盘全复盘',
    subtitle: '以技术专业度匹配高客单买家预期，还原 $3,000 撬动 $118,000 大单的完整闭环',
    goal: '建立“业务经理 + 技术工程师”联合方案跟进与 Zoom 试机逼单流程；完整复盘江苏激光设备厂 30 天投 $3,000 签 $118,000 合同的实战操盘全过程。',
    chapterSlugs: ['high-ticket-closing-case'],
  },
];
