import React from 'react';

const METRICS = [
  {
    name: '1. 观看率 (View Rate)',
    healthy: '15% – 30%',
    danger: '< 10%',
    action: '前 5 秒钩子太弱 → 重剪机器震撼动作 + 直接身份喊话',
    fillPercent: 72,
  },
  {
    name: '2. 单次观看费用 (CPV)',
    healthy: '$0.02 – $0.08（极准词 ≤ $0.12）',
    danger: '> $0.15',
    action: '观看率低或受众池过窄 → 扩充 50+ 相关搜索词 + 优化前 5 秒',
    fillPercent: 64,
  },
  {
    name: '3. 点击率 (CTR)',
    healthy: '0.5% – 1.5%',
    danger: '< 0.3%',
    action: '缺少强行动指令 → 最后 10 秒强口播 + 动态箭头 + 免费报价/打样',
    fillPercent: 58,
  },
  {
    name: '4. 落地页转化率 (CVR)',
    healthy: '3% – 8%',
    danger: '前端正常但 0 询盘',
    action: '90% 是落地页问题 → 查 3 秒加载、表单减至 4 项、首屏放权威证书',
    fillPercent: 78,
  },
];

export const FunnelMetricsBenchmark: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 6.1 · YouTube 高客单 B2B 漏斗四维诊断卡（经验参考区间）
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        自上而下逐级定位病根
      </span>
    </div>

    <div className="space-y-3">
      {METRICS.map((m) => (
        <div key={m.name} className="rounded-lg border border-zinc-200 bg-white p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-zinc-900">{m.name}</span>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 border border-emerald-200">
                健康参考：{m.healthy}
              </span>
              <span className="rounded-md bg-red-50 px-2 py-0.5 font-semibold text-red-700 border border-red-200">
                警戒：{m.danger}
              </span>
            </div>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-zinc-800"
              style={{ width: `${m.fillPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600">{m.action}</p>
        </div>
      ))}
    </div>
  </figure>
);
