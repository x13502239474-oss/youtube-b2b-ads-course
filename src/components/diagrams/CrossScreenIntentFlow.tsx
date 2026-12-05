import React from 'react';

export const CrossScreenIntentFlow: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 1.1 · Google 搜索跨屏意图截流 &amp; 5 秒免费过滤机制
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        原理流程示意
      </span>
    </div>
    <svg
      viewBox="0 0 720 270"
      className="h-auto w-full"
      role="img"
      aria-label="Google搜索跨屏意图截流至YouTube原理流程图"
    >
      <defs>
        <marker id="arrow-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#3F3F46" />
        </marker>
        <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#CC0000" />
        </marker>
      </defs>

      {/* Step 1: Google Search */}
      <rect x="16" y="24" width="204" height="106" rx="12" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <rect x="28" y="36" width="84" height="20" rx="10" fill="#EFF6FF" />
      <text x="70" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">第 1 步 · 搜词</text>
      <text x="28" y="76" fontSize="13" fontWeight="700" fill="#0F0F0F">欧美采购总监</text>
      <text x="28" y="96" fontSize="11.5" fill="#52525B">Google 搜 CNC / 激光机</text>
      <text x="28" y="114" fontSize="11" fill="#DC2626" fontWeight="600">搜索竞价痛点：~$12 / 次点击</text>

      {/* Arrow 1 -> 2 */}
      <line x1="224" y1="77" x2="256" y2="77" stroke="#3F3F46" strokeWidth="2" markerEnd="url(#arrow-dark)" />

      {/* Step 2: YouTube Demand Gen */}
      <rect x="262" y="24" width="204" height="106" rx="12" fill="#FFFFFF" stroke="#FF0000" strokeWidth="1.8" />
      <rect x="274" y="36" width="110" height="20" rx="10" fill="#FEF2F2" />
      <text x="329" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#CC0000">第 2 步 · 跨屏截流</text>
      <text x="274" y="76" fontSize="13" fontWeight="700" fill="#0F0F0F">打开 YouTube 看视频</text>
      <text x="274" y="96" fontSize="11.5" fill="#52525B">精准弹窗你的 60s 车间视频</text>
      <text x="274" y="114" fontSize="11" fill="#15803D" fontWeight="700">CPV 洼地：常 &lt; $0.05 / 次观看</text>

      {/* Arrow 2 -> 3 */}
      <line x1="470" y1="77" x2="502" y2="77" stroke="#CC0000" strokeWidth="2" markerEnd="url(#arrow-red)" />

      {/* Step 3: Filter & Convert */}
      <rect x="508" y="24" width="196" height="106" rx="12" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <rect x="520" y="36" width="94" height="20" rx="10" fill="#ECFDF5" />
      <text x="567" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">第 3 步 · 留资转化</text>
      <text x="520" y="76" fontSize="13" fontWeight="700" fill="#0F0F0F">高信任进站询盘</text>
      <text x="520" y="96" fontSize="11.5" fill="#52525B">有效率参考：50%–70%</text>
      <text x="520" y="114" fontSize="11" fill="#3F3F46">点击成本 ≈ 搜索广告 20%–40%</text>

      {/* Bottom 5-sec Skippable bar */}
      <rect x="16" y="154" width="688" height="96" rx="12" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <text x="32" y="178" fontSize="12.5" fontWeight="700" fill="#0F0F0F">
        Skippable In-Stream 免费过滤机制（0–30 秒时间轴）
      </text>
      <rect x="32" y="192" width="150" height="26" rx="6" fill="#FEE2E2" stroke="#FCA5A5" />
      <text x="107" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">
        0–5s：锁定行业喊话
      </text>
      <rect x="188" y="192" width="236" height="26" rx="6" fill="#F4F4F5" stroke="#D4D4D8" />
      <text x="306" y="209" textAnchor="middle" fontSize="11" fontWeight="600" fill="#3F3F46">
        5–30s：路人点 Skip Ad 且未点击 = 不扣 CPV
      </text>
      <rect x="430" y="192" width="258" height="26" rx="6" fill="#DCFCE7" stroke="#86EFAC" />
      <text x="559" y="209" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">
        看满 30s / 点击行动按钮 = 精准买家付费
      </text>
      <text x="32" y="236" fontSize="10.5" fill="#71717A">
        注：按转化出价时系统可能按 CPM 结算，前 5 秒劝退路人仍可避免低质误点污染 AI 学习模型。
      </text>
    </svg>
  </figure>
);
