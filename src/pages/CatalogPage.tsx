import React from 'react';
import { AppShell } from '../components/layout/AppShell';
import { CourseTocTree } from '../components/layout/CourseTocTree';
import { COURSE_META } from '../data/stages';
import { CHAPTERS } from '../data/courseIndex';
import { useLearningStore } from '../store/useLearningStore';

export const CatalogPage: React.FC = () => {
  const { state, overallProgressPercent, lastActiveChapterSlug } = useLearningStore();

  return (
    <AppShell activeChapterSlug={lastActiveChapterSlug ?? undefined} topTitle="完整课程目录">
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold tracking-wide text-red-700">
                全书四阶段 · 七大核心章节
              </span>
              <h1 className="mt-1 text-xl font-extrabold text-zinc-950 sm:text-2xl">
                {COURSE_META.title} · 目录
              </h1>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-right">
              <div className="text-[11px] text-zinc-500">已完成</div>
              <div className="text-sm font-extrabold text-zinc-900">
                {state.completedChapters.length} / {CHAPTERS.length} 章 ({overallProgressPercent}%)
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
            点击阶段标题可展开或收起，点击章节右侧箭头可展开该章 7 大标准板块并直达任意小节。
          </p>
        </div>

        <CourseTocTree activeSlug={lastActiveChapterSlug ?? undefined} showSubSections />
      </div>
    </AppShell>
  );
};
