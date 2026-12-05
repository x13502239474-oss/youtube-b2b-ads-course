import React from 'react';

export const LaserCase30DayChart: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 7.1 · 江苏激光设备厂 30 天实盘调优趋势与 45 天成交漏斗
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        个案实盘数据复盘
      </span>
    </div>

    <div className="grid gap-3 md:grid-cols-2">
      {/* Left: Before vs After Optimization */}
      <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
        <div className="mb-2.5 text-xs font-bold text-zinc-900">
          中段调优效果对比（第 1–10 天 vs 第 11–20 天）
        </div>
        <div className="space-y-3 text-xs">
          <div>
            <div className="mb-1 flex justify-between text-zinc-600">
              <span>落地页转化率 (CVR)：8 字段 → 4 字段 + 寄样背书</span>
              <span className="font-bold text-emerald-700">2.8% → 6.4%</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded bg-zinc-100 p-1.5">
                <div className="h-2.5 rounded bg-zinc-400" style={{ width: '35%' }} />
                <span className="mt-1 block text-[11px] text-zinc-600">调优前：2.8%</span>
              </div>
              <div className="rounded bg-emerald-50 p-1.5">
                <div className="h-2.5 rounded bg-emerald-600" style={{ width: '80%' }} />
                <span className="mt-1 block text-[11px] font-bold text-emerald-800">调优后：6.4%</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-zinc-600">
              <span>单条表单成本 (CPA)：排 App/30+娱乐频道后</span>
              <span className="font-bold text-red-700">$63.6 → $39.0</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded bg-red-50 p-1.5">
                <div className="h-2.5 rounded bg-red-400" style={{ width: '85%' }} />
                <span className="mt-1 block text-[11px] text-red-800">前 7 天：$63.6</span>
              </div>
              <div className="rounded bg-zinc-100 p-1.5">
                <div className="h-2.5 rounded bg-zinc-900" style={{ width: '52%' }} />
                <span className="mt-1 block text-[11px] font-bold text-zinc-900">调优后：$39.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: 30+45 day funnel */}
      <div className="rounded-xl border border-zinc-200 bg-white p-3.5">
        <div className="mb-2.5 text-xs font-bold text-zinc-900">
          30 天总耗 $3,000 → 45 天成交全漏斗
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between rounded-lg bg-zinc-900 px-3 py-2 text-white">
            <span>30 天总广告花费</span>
            <strong>$3,000（$100/天）</strong>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-zinc-100 px-3 py-1.5 text-zinc-900">
            <span>深度询盘总数（均价 $46.8）</span>
            <strong>64 条（搜索词 38 + 竞品 26）</strong>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-zinc-100 px-3 py-1.5 text-zinc-900">
            <span>有效 B 端工厂主（有效率 65.6%）</span>
            <strong>42 条</strong>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-1.5 text-amber-900 border border-amber-200">
            <span>Zoom 实时试机后寄出免费样片</span>
            <strong>14 份</strong>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-red-50 px-3 py-2 text-red-800 border border-red-200">
            <span>45 天签约 2 台高功率设备</span>
            <strong className="text-sm">$118,000 · 39x ROAS</strong>
          </div>
        </div>
      </div>
    </div>
  </figure>
);
