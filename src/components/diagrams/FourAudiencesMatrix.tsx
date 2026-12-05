import React from 'react';

export const FourAudiencesMatrix: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 5.1 · 四大意图受众的“精准度 × 扩量空间”协同结构
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        分广告组独立赛马
      </span>
    </div>
    <svg
      viewBox="0 0 720 230"
      className="h-auto w-full"
      role="img"
      aria-label="YouTube B2B 四大意图受众协同结构图"
    >
      {/* Card 1 */}
      <rect x="16" y="16" width="162" height="196" rx="12" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.6" />
      <text x="28" y="40" fontSize="11" fontWeight="700" fill="#CC0000">★★★★★ 核武器首选</text>
      <text x="28" y="62" fontSize="13.5" fontWeight="800" fill="#0F0F0F">1. 搜索意图受众</text>
      <text x="28" y="84" fontSize="10.5" fill="#3F3F46">Custom Segments (搜索词)</text>
      <text x="28" y="108" fontSize="10.5" fill="#27272A">• 30–50 个强采购英文长尾</text>
      <text x="28" y="126" fontSize="10.5" fill="#27272A">• 搜完即截流</text>
      <rect x="28" y="148" width="138" height="46" rx="8" fill="#FFFFFF" stroke="#FCA5A5" />
      <text x="97" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#B91C1C">搜索广告 20%–40%</text>
      <text x="97" y="184" textAnchor="middle" fontSize="10" fill="#52525B">点击成本超低截流</text>

      {/* Card 2 */}
      <rect x="190" y="16" width="162" height="196" rx="12" fill="#FFFFFF" stroke="#0F0F0F" strokeWidth="1.5" />
      <text x="202" y="40" fontSize="11" fontWeight="700" fill="#CC0000">★★★★★ 极高意向</text>
      <text x="202" y="62" fontSize="13.5" fontWeight="800" fill="#0F0F0F">2. 竞品网址截流</text>
      <text x="202" y="84" fontSize="10.5" fill="#3F3F46">Custom Segments (网站)</text>
      <text x="202" y="108" fontSize="10.5" fill="#27272A">• 10–15 个头部竞品官网</text>
      <text x="202" y="126" fontSize="10.5" fill="#27272A">• 行业权威 B2B 目录 URL</text>
      <rect x="202" y="148" width="138" height="46" rx="8" fill="#F4F4F5" />
      <text x="271" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F0F0F">截取相似浏览画像人群</text>
      <text x="271" y="184" textAnchor="middle" fontSize="10" fill="#52525B">而非在竞品网页放广告</text>

      {/* Card 3 */}
      <rect x="364" y="16" width="162" height="196" rx="12" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="376" y="40" fontSize="11" fontWeight="700" fill="#1D4ED8">★★★★ 稳健扩量池</text>
      <text x="376" y="62" fontSize="13.5" fontWeight="800" fill="#0F0F0F">3. In-Market 受众</text>
      <text x="376" y="84" fontSize="10.5" fill="#3F3F46">Google 官方商业采购包</text>
      <text x="376" y="108" fontSize="10.5" fill="#27272A">• Industrial Machinery</text>
      <text x="376" y="126" fontSize="10.5" fill="#27272A">• Construction Equipment</text>
      <rect x="376" y="148" width="138" height="46" rx="8" fill="#EFF6FF" />
      <text x="445" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1D4ED8">搜索词组跑满后</text>
      <text x="445" y="184" textAnchor="middle" fontSize="10" fill="#3F3F46">用于横向放量拓池</text>

      {/* Card 4 */}
      <rect x="538" y="16" width="166" height="196" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
      <text x="550" y="40" fontSize="11" fontWeight="700" fill="#047857">★★★★★ 临门收割</text>
      <text x="550" y="62" fontSize="13.5" fontWeight="800" fill="#0F0F0F">4. 再营销 &amp; 2.5% 相似</text>
      <text x="550" y="84" fontSize="10.5" fill="#3F3F46">全网触达 + 老客种子</text>
      <text x="550" y="108" fontSize="10.5" fill="#27272A">• 搜索/高停留/频道观众</text>
      <text x="550" y="126" fontSize="10.5" fill="#27272A">• 老客邮箱 2.5% Lookalike</text>
      <rect x="550" y="148" width="142" height="46" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
      <text x="621" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">覆盖 5–8 次触达周期</text>
      <text x="621" y="184" textAnchor="middle" fontSize="10" fill="#3F3F46">可拉高整体 ROI 约 1 倍</text>
    </svg>
  </figure>
);
