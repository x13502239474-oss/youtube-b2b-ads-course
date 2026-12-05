import React, { useState, useEffect } from 'react';
import { StickyNote, Check } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const ChapterNotesPanel: React.FC<{ slug: string; chapterTitle: string }> = ({
  slug,
  chapterTitle,
}) => {
  const { state, saveChapterNote } = useLearningStore();
  const existingNote = state.notes.find((n) => n.slug === slug)?.content ?? '';
  const [draft, setDraft] = useState(existingNote);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(existingNote);
  }, [existingNote, slug]);

  const handleSave = () => {
    saveChapterNote(slug, chapterTitle, draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <section className="my-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StickyNote className="h-4 w-4 text-red-600" />
          <h3 className="text-sm font-bold text-zinc-900">本章个人实操笔记（本地自动保存）</h3>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            <Check className="h-3.5 w-3.5" />
            已保存
          </span>
        )}
      </div>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={4}
        placeholder="记下你们工厂对应的英文长尾搜索词、头部竞品网址、或落地页需要修改的字段..."
        className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:border-red-500 focus:outline-none"
      />
      <div className="mt-2.5 flex items-center justify-between gap-3">
        <span className="text-xs text-zinc-500">所有笔记保存在当前设备，离线可用</span>
        <button
          type="button"
          onClick={handleSave}
          className="touch-target rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          保存笔记
        </button>
      </div>
    </section>
  );
};
