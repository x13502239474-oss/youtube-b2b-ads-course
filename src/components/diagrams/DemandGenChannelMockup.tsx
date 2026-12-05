import React from 'react';

export const DemandGenChannelMockup: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 4.1 · Demand Gen 广告组“频道控制（Channel Controls）”锁定纯 YouTube 示意
      </span>
      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 border border-amber-200">
        界面路径示意（菜单文案可能随 Google Ads 更新微调）
      </span>
    </div>

    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-xs">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-2.5">
        <div className="text-xs text-zinc-500">
          Google Ads → Demand Gen 系列 → <strong className="text-zinc-900">广告组层级 (Ad Group)</strong> → Channel Controls
        </div>
        <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
          防预算分散必改开关
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 opacity-75">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-600">
            <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-zinc-400" />
            自动选择所有 Google 频道（默认 ❌ 不选）
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
            预算会自动分流至 Discover 图文信息流、Gmail 邮箱与展示网络，稀释深度视频建立的专业信任。
          </p>
        </div>

        <div className="rounded-lg border-2 border-red-600 bg-red-50/40 p-3">
          <div className="flex items-center gap-2 text-xs font-bold text-red-700">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border-4 border-red-600 bg-white" />
            手动选择特定频道（✅ B2B 必选）
          </div>
          <div className="mt-2.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-emerald-200">
              <span className="font-medium text-zinc-900">☑ YouTube In-Stream（贴片）</span>
              <span className="text-[11px] font-semibold text-emerald-700">保留</span>
            </div>
            <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-emerald-200">
              <span className="font-medium text-zinc-900">☑ YouTube In-Feed（信息流）</span>
              <span className="text-[11px] font-semibold text-emerald-700">保留</span>
            </div>
            <div className="flex items-center justify-between rounded bg-white px-2.5 py-1.5 border border-emerald-200">
              <span className="font-medium text-zinc-900">☑ YouTube Shorts（9:16 竖屏）</span>
              <span className="text-[11px] font-semibold text-emerald-700">保留</span>
            </div>
            <div className="flex items-center justify-between rounded bg-zinc-100 px-2.5 py-1.5 text-zinc-500">
              <span>☐ Discover / Gmail / Display Network</span>
              <span className="text-[11px]">全部取消勾选</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </figure>
);
