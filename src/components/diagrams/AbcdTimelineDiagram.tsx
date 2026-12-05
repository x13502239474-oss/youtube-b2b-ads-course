import React from 'react';

export const AbcdTimelineDiagram: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 3.1 · ABCD 黄金 60 秒横屏主片 &amp; 25–35 秒 Shorts 节奏轴
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        分镜结构示意
      </span>
    </div>
    <svg
      viewBox="0 0 720 250"
      className="h-auto w-full"
      role="img"
      aria-label="YouTube B2B 视频 ABCD 四阶段时间轴图解"
    >
      {/* A */}
      <rect x="16" y="20" width="150" height="145" rx="12" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.8" />
      <text x="28" y="44" fontSize="14" fontWeight="800" fill="#CC0000">A · Attract</text>
      <text x="28" y="62" fontSize="11" fontWeight="700" fill="#B91C1C">0–5 秒（生死线）</text>
      <text x="28" y="86" fontSize="11" fill="#27272A">20mm 碳钢激光切割</text>
      <text x="28" y="103" fontSize="11" fill="#27272A">特写 + 直接喊话：</text>
      <text x="28" y="120" fontSize="10" fontWeight="600" fill="#52525B">Buying fiber laser...</text>
      <text x="28" y="148" fontSize="10.5" fontWeight="700" fill="#047857">✓ 让路人主动跳过省钱</text>

      {/* B */}
      <rect x="178" y="20" width="146" height="145" rx="12" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="190" y="44" fontSize="14" fontWeight="800" fill="#0F0F0F">B · Brand</text>
      <text x="190" y="62" fontSize="11" fontWeight="700" fill="#52525B">5–12 秒</text>
      <text x="190" y="86" fontSize="11" fill="#27272A">右上角常驻品牌 Logo</text>
      <text x="190" y="103" fontSize="11" fill="#27272A">切入带厂标自动化车间</text>
      <text x="190" y="122" fontSize="10" fontWeight="600" fill="#52525B">18-Year Direct Factory</text>
      <text x="190" y="148" fontSize="10.5" fontWeight="700" fill="#1D4ED8">✓ 确立源头工厂心智</text>

      {/* C */}
      <rect x="336" y="20" width="206" height="145" rx="12" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="348" y="44" fontSize="14" fontWeight="800" fill="#0F0F0F">C · Connect</text>
      <text x="348" y="62" fontSize="11" fontWeight="700" fill="#52525B">12–55 秒（信任核心）</text>
      <text x="348" y="86" fontSize="11" fill="#27272A">• 英文工程师拆解西门子电机/IPG</text>
      <text x="348" y="104" fontSize="11" fill="#27272A">• 展示加工精度卡尺实测</text>
      <text x="348" y="122" fontSize="11" fill="#27272A">• 算清 4 个月回本账</text>
      <text x="348" y="148" fontSize="10.5" fontWeight="700" fill="#0F0F0F">✓ 欧美装机案例 + CE/UL 认证</text>

      {/* D */}
      <rect x="554" y="20" width="150" height="145" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.6" />
      <text x="566" y="44" fontSize="14" fontWeight="800" fill="#B45309">D · Direct</text>
      <text x="566" y="62" fontSize="11" fontWeight="700" fill="#92400E">最后 10–15 秒</text>
      <text x="566" y="86" fontSize="11" fill="#27272A">左下角留白给 CTA 卡片</text>
      <text x="566" y="104" fontSize="11" fill="#27272A">动态箭头 + 强口播指令</text>
      <text x="566" y="122" fontSize="10" fontWeight="600" fill="#78350F">Download full spec sheet</text>
      <text x="566" y="148" fontSize="10.5" fontWeight="700" fill="#B45309">✓ 24h 免费定制报价</text>

      {/* Dual Format strip */}
      <rect x="16" y="182" width="688" height="52" rx="10" fill="#FFFFFF" stroke="#E4E4E7" />
      <rect x="28" y="194" width="106" height="28" rx="6" fill="#0F0F0F" />
      <text x="81" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">16:9 横屏主片</text>
      <text x="146" y="212" fontSize="11.5" fill="#27272A">45–90s · 吃透桌面端与大屏深度调研流量</text>
      <rect x="404" y="194" width="106" height="28" rx="6" fill="#FF0000" />
      <text x="457" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">9:16 竖屏 Shorts</text>
      <text x="522" y="212" fontSize="11.5" fill="#27272A">25–35s · 抢占低 CPM 短视频红利</text>
    </svg>
  </figure>
);
