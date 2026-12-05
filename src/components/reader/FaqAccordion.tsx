import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../types/course';
import { RichInlineText } from './RichInlineText';

export const FaqAccordion: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="touch-target flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-zinc-50"
            >
              <span className="text-sm font-semibold leading-snug text-zinc-900">
                Q{idx + 1}. {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-zinc-100 bg-zinc-50/70 px-4 py-3.5 text-sm leading-relaxed text-zinc-700 space-y-2">
                <p>
                  <strong className="text-zinc-900">常见误区/原因：</strong>
                  <RichInlineText text={item.cause} />
                </p>
                <p>
                  <strong className="text-red-700">正确解法：</strong>
                  <RichInlineText text={item.solution} />
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
