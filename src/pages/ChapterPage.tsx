import React, { useEffect, useState, useRef } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Target,
  BookMarked,
  Layers,
  ListChecks,
  Briefcase,
  HelpCircle,
  CheckSquare,
  Type,
  X,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CourseTocTree } from '../components/layout/CourseTocTree';
import { CalloutBox } from '../components/reader/CalloutBox';
import { ResponsiveTable } from '../components/reader/ResponsiveTable';
import { FaqAccordion } from '../components/reader/FaqAccordion';
import { BookmarkButton } from '../components/reader/BookmarkButton';
import { ChapterNotesPanel } from '../components/reader/ChapterNotesPanel';
import { RichInlineText } from '../components/reader/RichInlineText';
import { DiagramRenderer } from '../components/diagrams/DiagramRenderer';
import { CHAPTER_BY_SLUG, getChapterAdjacent } from '../data/courseIndex';
import { COURSE_STAGES } from '../data/stages';
import { useLearningStore } from '../store/useLearningStore';

export const ChapterPage: React.FC = () => {
  const { slug = 'why-youtube-b2b' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const targetSection = searchParams.get('section');

  const chapter = CHAPTER_BY_SLUG[slug];
  const {
    state,
    toggleChapterCompleted,
    updateChapterProgress,
    recordChapterVisit,
    setFontSize,
  } = useLearningStore();

  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState<number>(
    () => state.chapterProgress[slug]?.percent ?? 0
  );
  const restoredForSlugRef = useRef<string | null>(null);

  useEffect(() => {
    if (!chapter) return;
    recordChapterVisit(chapter.slug);
    setScrollPercent(state.chapterProgress[chapter.slug]?.percent ?? 0);
  }, [chapter?.slug]);

  // Restore saved reading position or jump to requested ?section=...
  useEffect(() => {
    if (!chapter) return;
    if (targetSection) {
      const el = document.getElementById(targetSection);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      restoredForSlugRef.current = `${chapter.slug}:${targetSection}`;
      return;
    }

    const restoreKey = `${chapter.slug}:default`;
    if (restoredForSlugRef.current !== restoreKey) {
      restoredForSlugRef.current = restoreKey;
      const savedY = state.chapterProgress[chapter.slug]?.scrollY ?? 0;
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedY > 60 ? savedY : 0, behavior: 'auto' });
      });
    }
  }, [chapter?.slug, targetSection]);

  // Save reading scroll progress continuously
  useEffect(() => {
    if (!chapter) return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const rawPct =
          docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 100;
        setScrollPercent(rawPct);
        updateChapterProgress(chapter.slug, {
          scrollY: Math.round(window.scrollY),
          percent: rawPct,
        });
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [chapter?.slug, updateChapterProgress]);

  if (!chapter) {
    return (
      <AppShell topTitle="未找到章节">
        <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-center">
          <h1 className="text-lg font-bold text-zinc-900">未找到对应课程章节</h1>
          <p className="mt-2 text-sm text-zinc-600">请返回课程目录重新选择。</p>
          <Link
            to="/catalog"
            className="touch-target mt-4 inline-flex items-center justify-center rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            打开课程目录
          </Link>
        </div>
      </AppShell>
    );
  }

  const stageMeta = COURSE_STAGES.find((s) => s.id === chapter.stageId);
  const { prev, next } = getChapterAdjacent(chapter.slug);
  const isCompleted = state.completedChapters.includes(chapter.slug);
  const proseSizeClass =
    state.fontSize === 'lg' ? 'text-[16.5px] leading-[1.85]' : 'text-[15px] leading-[1.8]';

  return (
    <AppShell
      activeChapterSlug={chapter.slug}
      topTitle={`第 ${chapter.number} 章 · ${chapter.title}`}
      onOpenMobileToc={() => setMobileTocOpen(true)}
      readingProgressPercent={scrollPercent}
    >
      <article className="mx-auto max-w-[780px]">
        {/* Chapter Header */}
        <header className="border-b border-zinc-200 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
              {stageMeta?.badge ?? '核心课程'} · 第 {chapter.number} 章
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFontSize(state.fontSize === 'base' ? 'lg' : 'base')}
                aria-label="切换阅读字号"
                className="touch-target inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <Type className="h-3.5 w-3.5" />
                <span>{state.fontSize === 'lg' ? '大字号' : '标准字号'}</span>
              </button>

              <BookmarkButton
                id={`bm-ch-${chapter.slug}`}
                slug={chapter.slug}
                sectionId="objectives"
                title={`第 ${chapter.number} 章：${chapter.title}`}
                excerpt={chapter.subtitle}
              />
            </div>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            {chapter.title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {chapter.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800">
              <Clock className="h-3.5 w-3.5 text-zinc-500" />
              预计精读 {chapter.readTimeMinutes} 分钟
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5 text-red-600" />
              本章交付：{chapter.deliverable}
            </span>
          </div>
        </header>

        {/* 1. 本章学习目标 */}
        <section id="objectives" className="section-anchor border-b border-zinc-200 py-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-red-600" />
              <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                1. 本章学习目标
              </h2>
            </div>
          </div>
          <ul className="space-y-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
            {chapter.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-800">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. 基础知识 */}
        <section id="foundations" className="section-anchor border-b border-zinc-200 py-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-red-600" />
              <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                2. 基础知识（零基础概念与底层作用）
              </h2>
            </div>
            <BookmarkButton
              id={`bm-${chapter.slug}-foundations`}
              slug={chapter.slug}
              sectionId="foundations"
              title={`第 ${chapter.number} 章 · 基础知识`}
              excerpt={chapter.foundations.intro[0]}
              compact
            />
          </div>

          <div className={`space-y-3 text-zinc-700 ${proseSizeClass}`}>
            {chapter.foundations.intro.map((p, idx) => (
              <p key={idx}>
                <RichInlineText text={p} />
              </p>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {chapter.foundations.concepts.map((c) => (
              <div
                key={c.term}
                className="rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs"
              >
                <div className="text-sm font-extrabold text-zinc-950">{c.term}</div>
                {c.enTerm && (
                  <div className="mt-0.5 text-[11px] font-semibold text-zinc-500">
                    {c.enTerm}
                  </div>
                )}
                <p className="mt-2 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                  <strong className="text-zinc-900">通俗解释：</strong>
                  <RichInlineText text={c.plainExplain} />
                </p>
                <p className="mt-1.5 rounded-lg bg-zinc-50 p-2 text-xs leading-relaxed text-zinc-700">
                  <strong className="text-red-700">为什么重要：</strong>
                  <RichInlineText text={c.whyItMatters} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 详细讲解 */}
        <section className="border-b border-zinc-200 py-7">
          <div className="mb-5 flex items-center gap-2">
            <Layers className="h-5 w-5 text-red-600" />
            <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
              3. 详细讲解
            </h2>
          </div>

          <div className="space-y-9">
            {chapter.deepDive.map((sub) => (
              <div key={sub.id} id={sub.id} className="section-anchor">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
                    {sub.title}
                  </h3>
                  <BookmarkButton
                    id={`bm-${chapter.slug}-${sub.id}`}
                    slug={chapter.slug}
                    sectionId={sub.id}
                    title={`第 ${chapter.number} 章 · ${sub.title}`}
                    excerpt={sub.paragraphs[0] ?? ''}
                    compact
                  />
                </div>

                <div className={`space-y-3.5 whitespace-pre-line text-zinc-700 ${proseSizeClass}`}>
                  {sub.paragraphs.map((p, i) => (
                    <p key={i}>
                      <RichInlineText text={p} />
                    </p>
                  ))}
                </div>

                {sub.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                    {sub.bullets.map((b, i) => (
                      <li
                        key={i}
                        className={`text-zinc-800 ${proseSizeClass} leading-relaxed`}
                      >
                        <RichInlineText text={b} />
                      </li>
                    ))}
                  </ul>
                )}

                {sub.comparisons &&
                  sub.comparisons.map((cmp) => (
                    <div key={cmp.label} className="my-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-red-200 bg-red-50/40 p-4">
                        <div className="text-xs font-bold text-red-800">{cmp.leftTitle}</div>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                          {cmp.leftText}
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                        <div className="text-xs font-bold text-emerald-800">
                          {cmp.rightTitle}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                          {cmp.rightText}
                        </p>
                      </div>
                    </div>
                  ))}

                {sub.table && <ResponsiveTable table={sub.table} />}

                {sub.diagramId && <DiagramRenderer diagramId={sub.diagramId} />}

                {sub.callouts &&
                  sub.callouts.map((c, cIdx) => <CalloutBox key={cIdx} callout={c} />)}
              </div>
            ))}
          </div>
        </section>

        {/* 4. 实际操作 */}
        <section className="border-b border-zinc-200 py-7">
          <div className="mb-5 flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-red-600" />
            <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
              4. 实际操作（分步上手流程）
            </h2>
          </div>

          <div className="space-y-6">
            {chapter.practicalSteps.map((block) => (
              <div
                key={block.id}
                id={block.id}
                className="section-anchor rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-zinc-900">{block.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {block.summary}
                    </p>
                  </div>
                  <BookmarkButton
                    id={`bm-${chapter.slug}-${block.id}`}
                    slug={chapter.slug}
                    sectionId={block.id}
                    title={`第 ${chapter.number} 章 · ${block.title}`}
                    excerpt={block.summary}
                    compact
                  />
                </div>

                <ol className="mt-4 space-y-3">
                  {block.steps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="rounded-xl border border-zinc-200 bg-white p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-extrabold text-white">
                          {step.stepNumber}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold text-zinc-950 sm:text-base">
                            {step.title}
                          </h4>
                          {step.menuPath && (
                            <div className="mt-1.5 inline-block rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                              路径：{step.menuPath}
                            </div>
                          )}
                          <p className={`mt-2 text-zinc-700 ${proseSizeClass}`}>
                            <RichInlineText text={step.detail} />
                          </p>
                          {step.tip && (
                            <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50/60 px-3 py-2 text-xs leading-relaxed text-amber-950">
                              <strong>实操提示：</strong>
                              <RichInlineText text={step.tip} />
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 5. 实际应用 */}
        <section id="application" className="section-anchor border-b border-zinc-200 py-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-red-600" />
              <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                5. 实际应用（真实外贸场景与底层因果）
              </h2>
            </div>
            <BookmarkButton
              id={`bm-${chapter.slug}-app`}
              slug={chapter.slug}
              sectionId="application"
              title={`第 ${chapter.number} 章 · ${chapter.realWorldApplication.scenarioTitle}`}
              excerpt={chapter.realWorldApplication.context}
              compact
            />
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 space-y-4">
            <h3 className="text-base font-extrabold text-zinc-900">
              {chapter.realWorldApplication.scenarioTitle}
            </h3>
            <p className={`text-zinc-700 ${proseSizeClass}`}>
              <strong className="text-zinc-900">场景背景：</strong>
              {chapter.realWorldApplication.context}
            </p>
            <div className="space-y-2 rounded-xl bg-zinc-50 p-4">
              {chapter.realWorldApplication.walkthrough.map((w, i) => (
                <p key={i} className="text-sm leading-relaxed text-zinc-800">
                  <RichInlineText text={w} />
                </p>
              ))}
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 text-sm leading-relaxed text-zinc-800">
              <strong className="text-red-700">为什么这样做有效（底层原因）：</strong>
              <RichInlineText text={chapter.realWorldApplication.whyItWorks} />
            </div>
          </div>
        </section>

        {/* 6. 常见问题 */}
        <section id="faq" className="section-anchor border-b border-zinc-200 py-7">
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-red-600" />
            <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
              6. 常见问题与排坑解答
            </h2>
          </div>
          <FaqAccordion items={chapter.faq} />
        </section>

        {/* 7. 本章总结 */}
        <section id="summary" className="section-anchor py-7">
          <div className="mb-4 flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-red-600" />
            <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
              7. 本章总结
            </h2>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-900 p-5 text-white">
            <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-100">
              {chapter.summary.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-zinc-700 pt-3.5 text-xs leading-relaxed text-zinc-300">
              <strong className="text-white">下一步衔接：</strong>
              {chapter.summary.nextStepHint}
            </p>
          </div>
        </section>

        {/* Personal Chapter Notes */}
        <ChapterNotesPanel slug={chapter.slug} chapterTitle={`第 ${chapter.number} 章：${chapter.title}`} />

        {/* Complete Chapter Toggle */}
        <div className="my-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-bold text-zinc-900">
                {isCompleted ? '已完成本章学习' : '学完本章了吗？'}
              </div>
              <p className="mt-0.5 text-xs text-zinc-600">
                手动标记完成后将计入工作台整体进度（数据保存在本机）。
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleChapterCompleted(chapter.slug)}
              className={`touch-target inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
                isCompleted
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  已标记完成（点击可取消）
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4" />
                  标记本章已完成
                </>
              )}
            </button>
          </div>
        </div>

        {/* Previous / Next Chapter Navigation */}
        <nav
          aria-label="章节上下篇导航"
          className="grid gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={`/chapter/${prev.slug}`}
              className="touch-target flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
            >
              <ChevronLeft className="h-5 w-5 shrink-0 text-zinc-500" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-zinc-500">上一章</div>
                <div className="truncate text-sm font-bold text-zinc-900">
                  第 {prev.number} 章：{prev.title}
                </div>
              </div>
            </Link>
          ) : (
            <Link
              to="/catalog"
              className="touch-target flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
            >
              <ChevronLeft className="h-5 w-5 shrink-0 text-zinc-500" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-zinc-500">返回目录</div>
                <div className="truncate text-sm font-bold text-zinc-900">查看完整课程目录</div>
              </div>
            </Link>
          )}

          {next ? (
            <Link
              to={`/chapter/${next.slug}`}
              className="touch-target flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-right transition-colors hover:bg-zinc-50"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-red-700">下一章</div>
                <div className="truncate text-sm font-bold text-zinc-900">
                  第 {next.number} 章：{next.title}
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-zinc-500" />
            </Link>
          ) : (
            <Link
              to="/checklist"
              className="touch-target flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/60 p-4 text-right transition-colors hover:bg-red-50"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-red-700">全部章节已读完</div>
                <div className="truncate text-sm font-bold text-red-800">
                  前往《知识实战清单》逐项落地 →
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-red-600" />
            </Link>
          )}
        </nav>
      </article>

      {/* Mobile Safe-Area Slide-Over TOC Drawer */}
      {mobileTocOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 lg:hidden"
          onClick={() => setMobileTocOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="课程与章节目录"
            onClick={(e) => e.stopPropagation()}
            className="safe-top safe-bottom safe-x flex h-full w-[86vw] max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
              <span className="text-sm font-extrabold text-zinc-900">课程章节与小节跳转</span>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                aria-label="关闭目录抽屉"
                className="touch-target inline-flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto clean-scroll p-3">
              <CourseTocTree
                activeSlug={chapter.slug}
                onNavigate={() => setMobileTocOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};
