import React from 'react';
import type { CourseTable } from '../../types/course';

export const ResponsiveTable: React.FC<{ table: CourseTable }> = ({ table }) => (
  <div className="my-5">
    {table.caption && (
      <div className="mb-2 text-xs font-semibold text-zinc-500">{table.caption}</div>
    )}

    {/* Desktop / Tablet horizontal scroll-contained table */}
    <div className="hidden sm:block w-full overflow-x-auto clean-scroll rounded-xl border border-zinc-200 bg-white">
      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50">
            {table.headers.map((h) => (
              <th key={h} className="px-4 py-3 text-xs font-bold tracking-wide text-zinc-800">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {table.rows.map((row, idx) => (
            <tr key={idx} className="align-top hover:bg-zinc-50/70">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`whitespace-pre-line px-4 py-3 leading-relaxed ${
                    cIdx === 0 ? 'font-semibold text-zinc-900 bg-zinc-50/40' : 'text-zinc-700'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile stacked card presentation (zero horizontal body overflow) */}
    <div className="space-y-3 sm:hidden">
      {table.rows.map((row, rIdx) => (
        <div key={rIdx} className="rounded-xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
          <div className="mb-2 border-b border-zinc-100 pb-2 text-sm font-bold text-zinc-900 whitespace-pre-line">
            {row[0]}
          </div>
          <dl className="space-y-2">
            {row.slice(1).map((cell, cIdx) => (
              <div key={cIdx}>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                  {table.headers[cIdx + 1]}
                </dt>
                <dd className="mt-0.5 whitespace-pre-line text-sm leading-relaxed text-zinc-700">
                  {cell}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </div>
);
