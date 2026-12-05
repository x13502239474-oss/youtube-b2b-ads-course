import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Play,
  Search,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { COURSE_META, COURSE_STAGES } from '../data/stages';
import { CHAPTERS, CHAPTER_BY_SLUG } from '../data/courseIndex';
import { CHECKLIST_TASKS } from '../data/checklist';
import { useLearningStore } from '../store/useLearningStore';

export const HomePage: React.FC = () => {
  const { state, overallProgressPercent, lastActiveChapterSlug } = useLearningStore();

  const totalChapters = CHAPTERS.length;
  const completedCount = state.completedChapters.length;
  const activeChapter =
    (lastActiveChapterSlug && CHAPTER_BY_SLUG[lastActiveChapterSlug]) || CHAPTERS[0];
  const hasStarted = state.recentHistory.length > 0 || completedCount > 0;
  const checklistDoneCount = state.completedChecklistIds.length;
  const checklistTotal = CHECKLIST_TASKS.length;

  return (
    <AppShell activeChapterSlug={activeChapter.slug}>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Workbench Hero */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-bold tracking-wide text-zinc-700">
            <span className="h-2 w-2 rounded-full bg-red-600" />
            {COURSE_META.seriesCode}
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            {COURSE_META.title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {COURSE_META.subtitle}
          </p>
          <p className="mt-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3.5 text-xs leading-relaxed text-zinc-700 sm:text-sm">
            {COURSE_META.positioningSummary}
          </p>

          {/* Compact Key Metrics Row */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3">
              <div className="text-[11px] font-medium text-zinc-500">总章节数量</div>
              <div className="mt-1 text-xl font-extrabold text-zinc-950 sm:text-2xl">
                {totalChapters} <span className="text-xs font-semibold text-zinc-500">章</span>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3">
              <div className="text-[11px] font-medium text-zinc-500">已完成章节</div>
              <div className="mt-1 text-xl font-extrabold text-emerald-700 sm:text-2xl">
                {completedCount} <span className="text-xs font-semibold text-zinc-500">/ {totalChapters}</span>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3">
              <div className="text-[11px] font-medium text-zinc-500">整体学习进度</div>
              <div className="mt-1 text-xl font-extrabold text-red-600 sm:text-2xl">
                {overallProgressPercent}%
              </div>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-600">
              <span>课程学习进度</span>
              <span className="font-semibold text-zinc-900">
                已完成 {completedCount} / {totalChapters} 章 · 实战清单 {checklistDoneCount}/{checklistTotal}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full rounded-full bg-red-600 transition-all duration-300"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* Continue Learning / Recent Chapter Card */}
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs font-bold text-red-700">
                <Sparkles className="h-3.5 w-3.5" />
                {hasStarted ? '最近学习章节 · 接着上次位置继续' : '推荐从第 1 章零基础开始'}
              </div>
              <h2 className="mt-1.5 text-lg font-extrabold text-zinc-950">
                第 {activeChapter.number} 章：{activeChapter.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                {activeChapter.subtitle}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span>预计阅读 {activeChapter.readTimeMinutes} 分钟</span>
                <span>·</span>
                <span>
                  本章节进度{' '}
                  <strong className="text-zinc-800">
                    {state.chapterProgress[activeChapter.slug]?.percent ?? 0}%
                  </strong>
                </span>
              </div>
            </div>

            <Link
              to={`/chapter/${activeChapter.slug}`}
              className="touch-target inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-red-700"
            >
              <Play className="h-4 w-4 fill-white" />
              {hasStarted ? '继续学习' : '开始学习第 1 章'}
            </Link>
          </div>
        </section>

        {/* Course Positioning Summary */}
        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-4">
            <div className="text-xs font-bold text-zinc-500">适用对象</div>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-zinc-900">
              {COURSE_META.targetAudience}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4">
            <div className="text-xs font-bold text-zinc-500">最佳适配客单价</div>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-zinc-900">
              {COURSE_META.bestOrderValue}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4">
            <div className="text-xs font-bold text-zinc-500">核心武器</div>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-zinc-900">
              {COURSE_META.coreWeapon}
            </p>
          </div>
        </section>

        {/* 4-Stage Learning Map */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-zinc-950 sm:text-lg">
              四阶段投流学习路径
            </h2>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
            >
              查看完整多级目录
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {COURSE_STAGES.map((stage) => {
              const done = stage.chapterSlugs.filter((s) =>
                state.completedChapters.includes(s)
              ).length;
              const firstSlug = stage.chapterSlugs[0];
              const isAllDone = done === stage.chapterSlugs.length;

              return (
                <div
                  key={stage.id}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                        {stage.badge}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isAllDone ? 'text-emerald-700' : 'text-zinc-500'
                        }`}
                      >
                        {isAllDone && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {done}/{stage.chapterSlugs.length} 章
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-zinc-900">{stage.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">{stage.goal}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
                    {stage.chapterSlugs.map((slug) => {
                      const ch = CHAPTER_BY_SLUG[slug];
                      if (!ch) return null;
                      const chDone = state.completedChapters.includes(slug);
                      return (
                        <Link
                          key={slug}
                          to={`/chapter/${slug}`}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                            chDone
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                          }`}
                        >
                          第 {ch.number} 章
                        </Link>
                      );
                    })}
                    <Link
                      to={`/chapter/${firstSlug}`}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-zinc-900 hover:text-red-600"
                    >
                      进入本阶段
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Tools Strip */}
        <section className="grid gap-3 sm:grid-cols-3">
          <Link
            to="/catalog"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-zinc-900">完整课程目录</div>
              <div className="text-xs text-zinc-500">支持多级章节展开跳转</div>
            </div>
          </Link>

          <Link
            to="/checklist"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-zinc-900">
                知识实战清单 ({checklistDoneCount}/{checklistTotal})
              </div>
              <div className="text-xs text-zinc-500">逐项对照上线防漏检</div>
            </div>
          </Link>

          <Link
            to="/hub?tab=search"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-zinc-900">搜索、收藏与笔记</div>
              <div className="text-xs text-zinc-500">本地保存，随时检索</div>
            </div>
          </Link>
        </section>

        {/* Offline Capability Footnote */}
        <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
          <WifiOff className="h-4 w-4 shrink-0 text-zinc-500" />
          <span>
            无需注册账号：学习进度、阅读位置、收藏夹与实操笔记均保存在本地设备，安装至主屏幕后可完整离线学习。
          </span>
        </div>
      </div>
    </AppShell>
  );
};
