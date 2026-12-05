import React from 'react';

export const TrackingOciArchitecture: React.FC = () => (
  <figure className="my-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold tracking-wide text-zinc-700">
        图解 2.2 · GTM + 增强型转化 + OCI 离线大单回传闭环架构
      </span>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 border border-zinc-200">
        数据回传链路示意
      </span>
    </div>
    <svg
      viewBox="0 0 720 265"
      className="h-auto w-full"
      role="img"
      aria-label="GTM、增强型转化与GCLID离线转化导入闭环架构图"
    >
      <defs>
        <marker id="oci-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#3F3F46" />
        </marker>
        <marker id="oci-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#CC0000" />
        </marker>
      </defs>

      {/* Box 1 */}
      <rect x="16" y="20" width="154" height="92" rx="10" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="93" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F0F0F">1. YouTube 点击</text>
      <text x="93" y="66" textAnchor="middle" fontSize="11" fill="#52525B">网址自动附带唯一</text>
      <rect x="34" y="76" width="118" height="22" rx="6" fill="#FEF2F2" />
      <text x="93" y="91" textAnchor="middle" fontSize="11" fontWeight="700" fill="#CC0000">?gclid=Cj0K...</text>

      <line x1="174" y1="66" x2="196" y2="66" stroke="#3F3F46" strokeWidth="2" markerEnd="url(#oci-arrow)" />

      {/* Box 2 */}
      <rect x="202" y="20" width="168" height="92" rx="10" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="286" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F0F0F">2. 独立站填表 /thank-you</text>
      <text x="286" y="64" textAnchor="middle" fontSize="11" fill="#52525B">GTM 触发主转化：Submit Lead</text>
      <text x="286" y="82" textAnchor="middle" fontSize="10.5" fill="#1D4ED8" fontWeight="600">
        SHA-256 哈希邮箱/手机回传
      </text>
      <text x="286" y="98" textAnchor="middle" fontSize="10" fill="#71717A">（WhatsApp/复制邮箱仅作辅助）</text>

      <line x1="374" y1="66" x2="396" y2="66" stroke="#3F3F46" strokeWidth="2" markerEnd="url(#oci-arrow)" />

      {/* Box 3 */}
      <rect x="402" y="20" width="146" height="92" rx="10" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="475" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F0F0F">3. 公司 CRM 沉淀</text>
      <text x="475" y="65" textAnchor="middle" fontSize="11" fill="#52525B">隐藏字段写入 GCLID</text>
      <text x="475" y="83" textAnchor="middle" fontSize="11" fill="#047857" fontWeight="600">业务判别 A 类大单</text>
      <text x="475" y="100" textAnchor="middle" fontSize="10.5" fill="#52525B">/ 已签约合同金额</text>

      <line x1="552" y1="66" x2="574" y2="66" stroke="#CC0000" strokeWidth="2" markerEnd="url(#oci-red)" />

      {/* Box 4 */}
      <rect x="580" y="20" width="124" height="92" rx="10" fill="#FEF2F2" stroke="#FF0000" strokeWidth="1.6" />
      <text x="642" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#CC0000">4. 每周 OCI 回传</text>
      <text x="642" y="66" textAnchor="middle" fontSize="10.5" fill="#3F3F46">GCLID + 哈希身份</text>
      <text x="642" y="83" textAnchor="middle" fontSize="10.5" fill="#3F3F46">双轨导入 Google Ads</text>
      <text x="642" y="100" textAnchor="middle" fontSize="9.5" fill="#71717A">(API: Data Manager)</text>

      {/* Feedback loop arrow */}
      <path
        d="M 642 118 L 642 178 L 93 178 L 93 120"
        fill="none"
        stroke="#CC0000"
        strokeWidth="2"
        strokeDasharray="6 4"
        markerEnd="url(#oci-red)"
      />
      <rect x="190" y="158" width="356" height="36" rx="18" fill="#FFFFFF" stroke="#FF0000" strokeWidth="1.4" />
      <text x="368" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#CC0000">
        闭环进化：Google AI 抛弃低质点击，专抓会签大合同的企业老板
      </text>

      {/* Bottom compliance bar */}
      <rect x="16" y="210" width="688" height="40" rx="8" fill="#FFFFFF" stroke="#E4E4E7" />
      <text x="30" y="234" fontSize="11" fill="#3F3F46">
        2026 最佳实践：同一条离线记录同时上传 GCLID + 哈希邮箱/手机互为兜底；欧盟/EEA 市场启用增强型转化需配合 Consent Mode v2。
      </text>
    </svg>
  </figure>
);
