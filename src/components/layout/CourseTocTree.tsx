import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import { COURSE_STAGES } from '../../data/stages';
import { CHAPTER_BY_SLUG } from '../../data/courseIndex';
import { useLearningStore } from '../../store/useLearningStore';

interface CourseTocTreeProps {
  activeSlug?: string;
  onNavigate?: () => void;
  showSubSections?: boolean;
}

export const CourseTocTree: React.FC<CourseTocTreeProps> = ({
  activeSlug,
  onNavigate,
  showSubSections = true,
}) => {
  const { state } = useLearningStore();

  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const s of COURSE_STAGES) {
      initial[s.id] = true;
    }
    return initial;
  });

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (activeSlug) initial[activeSlug] = true;
    return initial;
  });

  const toggleStage = (id: string) => {
    setExpandedStages((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleChapter = (e: React.MouseEvent, slug: string, currentOpen: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedChapters((prev) => ({ ...prev, [slug]: !currentOpen }));
  };

  return (
    <div className="space-y-3">
      {COURSE_STAGES.map((stage) => {
        const isStageOpen = expandedStages[stage.id] ?? true;
        const stageCompletedCount = stage.chapterSlugs.filter((s) =>
          state.completedChapters.includes(s)
        ).length;

        return (
          <div
            key={stage.id}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
          >
            <button
              type="button"
              onClick={() => toggleStage(stage.id)}
              aria-expanded={isStageOpen}
              className="touch-target flex w-full items-center justify-between gap-2 bg-zinc-50 px-3.5 py-2.5 text-left transition-colors hover:bg-zinc-100"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-bold tracking-wide text-red-700">
                  {stage.badge}
                </div>
                <div className="truncate text-xs font-bold text-zinc-900">{stage.title}</div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-zinc-600 border border-zinc-200">
                  {stageCompletedCount}/{stage.chapterSlugs.length}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-zinc-500 transition-transform ${
                    isStageOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {isStageOpen && (
              <div className="divide-y divide-zinc-100">
                {stage.chapterSlugs.map((slug) => {
                  const ch = CHAPTER_BY_SLUG[slug];
                  if (!ch) return null;
                  const isActive = activeSlug === ch.slug;
                  const isCompleted = state.completedChapters.includes(ch.slug);
                  const progressPct = state.chapterProgress[ch.slug]?.percent ?? 0;
                  const isChapterOpen = expandedChapters[ch.slug] ?? isActive;

                  const subSections = [
                    { id: 'objectives', label: '1. 本章学习目标' },
                    { id: 'foundations', label: '2. 基础知识' },
                    ...ch.deepDive.map((d) => ({ id: d.id, label: `3. ${d.title}` })),
                    ...ch.practicalSteps.map((p) => ({ id: p.id, label: `4. ${p.title}` })),
                    { id: 'application', label: '5. 实际应用' },
                    { id: 'faq', label: '6. 常见问题' },
                    { id: 'summary', label: '7. 本章总结' },
                  ];

                  return (
                    <div
                      key={ch.slug}
                      className={isActive ? 'bg-red-50/50' : 'bg-white'}
                    >
                      <div className="flex items-center gap-1 px-2.5 py-1.5">
                        <Link
                          to={`/chapter/${ch.slug}`}
                          onClick={onNavigate}
                          className={`touch-target flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors ${
                            isActive
                              ? 'text-red-700 font-bold'
                              : 'text-zinc-800 hover:bg-zinc-50'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          ) : progressPct > 0 ? (
                            <PlayCircle className="h-4 w-4 shrink-0 text-red-600" />
                          ) : (
                            <Circle className="h-4 w-4 shrink-0 text-zinc-300" />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500">
                              <span>第 {ch.number} 章</span>
                              {isCompleted ? (
                                <span className="text-emerald-700">· 已完成</span>
                              ) : progressPct > 0 ? (
                                <span className="text-red-600">· 已读 {progressPct}%</span>
                              ) : null}
                            </div>
                            <div className="line-clamp-2 text-xs font-semibold leading-snug">
                              {ch.title}
                            </div>
                          </div>
                        </Link>

                        {showSubSections && (
                          <button
                            type="button"
                            onClick={(e) => toggleChapter(e, ch.slug, isChapterOpen)}
                            aria-label={`展开第 ${ch.number} 章小节`}
                            aria-expanded={isChapterOpen}
                            className="touch-target inline-flex shrink-0 items-center justify-center rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                          >
                            <ChevronRight
                              className={`h-4 w-4 transition-transform ${
                                isChapterOpen ? 'rotate-90 text-zinc-700' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {showSubSections && isChapterOpen && (
                        <div className="mb-2 ml-8 mr-2.5 space-y-0.5 border-l border-zinc-200 pl-2.5">
                          {subSections.map((sub) => (
                            <Link
                              key={sub.id}
                              to={`/chapter/${ch.slug}?section=${encodeURIComponent(sub.id)}`}
                              onClick={onNavigate}
                              className="block rounded-md px-2 py-1.5 text-xs text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
