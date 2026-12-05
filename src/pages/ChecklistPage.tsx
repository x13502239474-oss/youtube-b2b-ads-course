import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHECKLIST_TASKS } from '../data/checklist';
import { COURSE_STAGES } from '../data/stages';
import { useLearningStore } from '../store/useLearningStore';
import { RichInlineText } from '../components/reader/RichInlineText';

export const ChecklistPage: React.FC = () => {
  const { state, toggleChecklistTask } = useLearningStore();
  const [stageFilter, setStageFilter] = useState<string>('all');

  const completedSet = new Set(state.completedChecklistIds);
  const doneCount = CHECKLIST_TASKS.filter((t) => completedSet.has(t.id)).length;
  const pct = Math.round((doneCount / CHECKLIST_TASKS.length) * 100);

  const visibleTasks =
    stageFilter === 'all'
      ? CHECKLIST_TASKS
      : CHECKLIST_TASKS.filter((t) => t.stageId === stageFilter);

  return (
    <AppShell topTitle="知识实战清单">
      <div className="mx-auto max-w-3xl space-y-5">
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold tracking-wide text-red-700">
                基于原始教程 SOP 整理 · 16 项可执行任务
              </span>
              <h1 className="mt-1 text-xl font-extrabold text-zinc-950 sm:text-2xl">
                YouTube 高客单 B2B 投流实战清单
              </h1>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-right">
              <div className="text-[11px] text-zinc-500">执行完成度</div>
              <div className="text-base font-extrabold text-red-600">
                {doneCount} / {CHECKLIST_TASKS.length} ({pct}%)
              </div>
            </div>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
            <div
              className="h-full rounded-full bg-red-600 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </section>

        {/* Stage Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`touch-target rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              stageFilter === 'all'
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            全部阶段 ({CHECKLIST_TASKS.length})
          </button>
          {COURSE_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setStageFilter(stage.id)}
              className={`touch-target rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                stageFilter === stage.id
                  ? 'border-red-600 bg-red-50 text-red-700'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              {stage.badge}
            </button>
          ))}
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          {visibleTasks.map((task) => {
            const done = completedSet.has(task.id);
            return (
              <div
                key={task.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  done
                    ? 'border-emerald-200 bg-emerald-50/40'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleChecklistTask(task.id)}
                    aria-pressed={done}
                    aria-label={done ? `取消完成 ${task.title}` : `标记完成 ${task.title}`}
                    className="touch-target -ml-1 -mt-1 flex shrink-0 items-center justify-center rounded-lg p-1"
                  >
                    {done ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <Circle className="h-6 w-6 text-zinc-300 hover:text-zinc-500" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
                        {task.tag}
                      </span>
                    </div>
                    <h2
                      className={`mt-1 text-sm font-bold leading-snug sm:text-base ${
                        done ? 'text-zinc-500 line-through' : 'text-zinc-900'
                      }`}
                    >
                      {task.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      <RichInlineText text={task.detail} />
                    </p>
                    <div className="mt-2.5">
                      <Link
                        to={`/chapter/${task.chapterSlug}?section=${encodeURIComponent(
                          task.sectionId
                        )}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                      >
                        查看对应教程步骤
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};
