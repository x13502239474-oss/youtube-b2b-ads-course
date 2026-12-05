import React from 'react';

export const LandingPageWireframe: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 2.1 · YouTube 高转化独立站落地页首屏 4 要素线框图
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        首屏免滚动结构示意
      </span>
    </div>
    <svg
      viewBox="0 0 720 330"
      className="h-auto w-full"
      role="img"
      aria-label="YouTube B2B 高转化落地页首屏4要素线框示意"
    >
      {/* Browser frame */}
      <rect x="16" y="12" width="688" height="304" rx="14" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <rect x="16" y="12" width="688" height="34" rx="14" fill="#F4F4F5" />
      <rect x="16" y="34" width="688" height="12" fill="#F4F4F5" />
      <circle cx="38" cy="29" r="5" fill="#EF4444" />
      <circle cx="56" cy="29" r="5" fill="#F59E0B" />
      <circle cx="74" cy="29" r="5" fill="#22C55E" />
      <rect x="108" y="20" width="410" height="18" rx="6" fill="#FFFFFF" stroke="#E4E4E7" />
      <text x="120" y="33" fontSize="10.5" fill="#52525B">
        https://yourfactory.com/cnc-router?gclid=Cj0KCQ...
      </text>
      <rect x="530" y="20" width="156" height="18" rx="6" fill="#DCFCE7" />
      <text x="608" y="33" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#166534">
        加载速度 &lt; 3 秒
      </text>

      {/* Element 1: Headline */}
      <rect x="34" y="60" width="402" height="62" rx="10" fill="#FEF2F2" stroke="#FCA5A5" strokeDasharray="4 3" />
      <text x="46" y="79" fontSize="11" fontWeight="700" fill="#CC0000">① 精准价值主张大标题（与视频广告完全一致）</text>
      <text x="46" y="100" fontSize="12.5" fontWeight="700" fill="#0F0F0F">
        Industrial 5-Axis CNC Routers — Direct From
      </text>
      <text x="46" y="114" fontSize="12.5" fontWeight="700" fill="#0F0F0F">
        ISO-Certified Factory
      </text>

      {/* Element 2: Visual / 30s loop */}
      <rect x="34" y="132" width="402" height="104" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="46" y="152" fontSize="11" fontWeight="700" fill="#1E293B">
        ② 核心产品实景图 / 30 秒静音自动循环运行动图
      </text>
      <rect x="160" y="164" width="150" height="56" rx="8" fill="#E2E8F0" />
      <polygon points="228,180 228,204 248,192" fill="#FF0000" />
      <text x="235" y="216" textAnchor="middle" fontSize="10" fill="#475569">
        高速加工 · 工业级做工质感
      </text>

      {/* Element 3: Trust Badges */}
      <rect x="34" y="246" width="402" height="54" rx="10" fill="#F4F4F5" stroke="#D4D4D8" />
      <text x="46" y="266" fontSize="11" fontWeight="700" fill="#27272A">
        ③ 权威信任背书墙
      </text>
      <rect x="46" y="274" width="66" height="18" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
      <text x="79" y="287" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F0F0F">CE / UL</text>
      <rect x="120" y="274" width="76" height="18" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
      <text x="158" y="287" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F0F0F">ISO 9001</text>
      <rect x="204" y="274" width="106" height="18" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
      <text x="257" y="287" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3F3F46">服务 60+ 国家</text>
      <rect x="318" y="274" width="104" height="18" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
      <text x="370" y="287" textAnchor="middle" fontSize="10" fontWeight="600" fill="#3F3F46">国际展会实拍</text>

      {/* Element 4: Form */}
      <rect x="452" y="60" width="234" height="240" rx="12" fill="#FFFFFF" stroke="#0F0F0F" strokeWidth="1.8" />
      <text x="466" y="82" fontSize="11.5" fontWeight="700" fill="#CC0000">④ 首屏极简询盘表（4–5 项）</text>
      <rect x="466" y="94" width="206" height="28" rx="6" fill="#F8F9FA" stroke="#D4D4D8" />
      <text x="476" y="112" fontSize="11" fill="#52525B">1. Name *</text>
      <rect x="466" y="128" width="206" height="28" rx="6" fill="#F8F9FA" stroke="#D4D4D8" />
      <text x="476" y="146" fontSize="11" fill="#52525B">2. Business Email *</text>
      <rect x="466" y="162" width="206" height="28" rx="6" fill="#F8F9FA" stroke="#D4D4D8" />
      <text x="476" y="180" fontSize="11" fill="#52525B">3. Phone / WhatsApp *</text>
      <rect x="466" y="196" width="206" height="36" rx="6" fill="#F8F9FA" stroke="#D4D4D8" />
      <text x="476" y="218" fontSize="11" fill="#52525B">4. Material / Spec Requirement</text>
      <rect x="466" y="244" width="206" height="34" rx="8" fill="#FF0000" />
      <text x="569" y="265" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
        Get Free Quote &amp; Spec Sheet
      </text>
      <text x="569" y="292" textAnchor="middle" fontSize="9.5" fill="#71717A">
        + 隐藏字段自动捕获 URL GCLID
      </text>
    </svg>
  </figure>
);
