import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Bookmark,
  StickyNote,
  History,
  Trash2,
  ExternalLink,
  Download,
  RotateCcw,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { searchCourseContent } from '../utils/search';
import { CHAPTER_BY_SLUG } from '../data/courseIndex';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { useLearningStore } from '../store/useLearningStore';

type HubTab = 'search' | 'bookmarks' | 'notes' | 'history';

export const LearningHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') as HubTab | null;
  const activeTab: HubTab =
    rawTab && ['search', 'bookmarks', 'notes', 'history'].includes(rawTab)
      ? rawTab
      : 'search';
  const [query, setQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    state,
    removeBookmark,
    deleteNote,
    exportBackupJson,
    resetAllProgress,
  } = useLearningStore();

  const searchResults = useMemo(() => searchCourseContent(query), [query]);

  const switchTab = (tab: HubTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yt-b2b-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: HubTab; label: string; count?: number; icon: React.FC<{ className?: string }> }[] = [
    { id: 'search', label: '全文搜索', icon: Search },
    { id: 'bookmarks', label: '我的收藏', count: state.bookmarks.length, icon: Bookmark },
    { id: 'notes', label: '我的笔记', count: state.notes.length, icon: StickyNote },
    { id: 'history', label: '最近记录', count: state.recentHistory.length, icon: History },
  ];

  const hotQueries = ['GCLID', 'Demand Gen', 'ABCD', 'Channel Controls', '激光', '竞品', '落地页'];

  return (
    <AppShell topTitle="个人学习中心">
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Header Card */}
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
          <h1 className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
            个人学习中心（本地离线工作台）
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
            无需登录账号，您的全部收藏、章节笔记、阅读进度与实战清单勾选均安全保存在当前设备。
          </p>

          {/* Tabs */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTab(t.id)}
                  className={`touch-target flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'border-red-600 bg-red-600 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                  {typeof t.count === 'number' && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      {t.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Tab 1: Full-Text Search */}
        {activeTab === 'search' && (
          <section className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索全部 7 章课程、专业术语、实操清单（如 GCLID、ABCD、激光）..."
                className="touch-target w-full rounded-xl border border-zinc-300 bg-white py-3 pr-4 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none"
              />
            </div>

            {!query.trim() ? (
              <div className="space-y-5">
                <div>
                  <div className="mb-2 text-xs font-bold text-zinc-500">常用关键词快搜</div>
                  <div className="flex flex-wrap gap-2">
                    {hotQueries.map((hq) => (
                      <button
                        key={hq}
                        type="button"
                        onClick={() => setQuery(hq)}
                        className="touch-target rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                      >
                        {hq}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 text-xs font-bold text-zinc-500">
                    核心术语速查表（共 {GLOSSARY_ENTRIES.length} 项）
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {GLOSSARY_ENTRIES.map((g) => (
                      <Link
                        key={g.enTerm}
                        to={`/chapter/${g.chapterSlug}?section=foundations`}
                        className="rounded-xl border border-zinc-200 bg-white p-3.5 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-zinc-900">{g.term}</span>
                          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600">
                            {g.category}
                          </span>
                        </div>
                        <div className="text-[11px] font-medium text-zinc-500">{g.enTerm}</div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                          {g.plainDefinition}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
                没有找到包含 “{query}” 的内容，请换个关键词试试（如 `Demand Gen`、`CPV`、`落地页`）。
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-500">
                  共找到 {searchResults.length} 条相关内容
                </div>
                {searchResults.map((hit) => (
                  <Link
                    key={hit.id}
                    to={`/chapter/${hit.chapterSlug}${
                      hit.sectionId ? `?section=${encodeURIComponent(hit.sectionId)}` : ''
                    }`}
                    className="block rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-red-200 hover:bg-red-50/20"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                        {hit.badge}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-zinc-900">{hit.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">{hit.snippet}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tab 2: Bookmarks */}
        {activeTab === 'bookmarks' && (
          <section className="space-y-3">
            {state.bookmarks.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                <p className="text-sm font-medium text-zinc-700">还没有收藏任何知识点</p>
                <p className="mt-1 text-xs text-zinc-500">
                  在阅读课程时点击章节或小节右上角的「收藏」按钮即可保存到这里。
                </p>
                <Link
                  to="/catalog"
                  className="touch-target mt-4 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white"
                >
                  去逛课程目录
                </Link>
              </div>
            ) : (
              state.bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      to={`/chapter/${bm.slug}${
                        bm.sectionId ? `?section=${encodeURIComponent(bm.sectionId)}` : ''
                      }`}
                      className="min-w-0 flex-1"
                    >
                      <h3 className="text-sm font-bold text-zinc-900 hover:text-red-700">
                        {bm.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                        {bm.excerpt}
                      </p>
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeBookmark(bm.id)}
                      aria-label={`删除收藏 ${bm.title}`}
                      className="touch-target inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Tab 3: Notes */}
        {activeTab === 'notes' && (
          <section className="space-y-3">
            {state.notes.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center">
                <p className="text-sm font-medium text-zinc-700">暂无个人实操笔记</p>
                <p className="mt-1 text-xs text-zinc-500">
                  每章底部的笔记输入框支持随时记录你们工厂的关键词、竞品官网或投放策略。
                </p>
              </div>
            ) : (
              state.notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl border border-zinc-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/chapter/${note.slug}`} className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-red-700">{note.chapterTitle}</div>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-800">
                        {note.content}
                      </p>
                      <div className="mt-2 text-[11px] text-zinc-400">
                        更新于 {new Date(note.updatedAt).toLocaleString('zh-CN')}
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => deleteNote(note.id)}
                      aria-label={`删除笔记 ${note.chapterTitle}`}
                      className="touch-target inline-flex shrink-0 items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Tab 4: Recent History & Backup */}
        {activeTab === 'history' && (
          <section className="space-y-5">
            {state.recentHistory.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
                暂无最近阅读记录，打开任意章节后会自动记录。
              </div>
            ) : (
              <div className="space-y-2.5">
                {state.recentHistory.map((h) => {
                  const ch = CHAPTER_BY_SLUG[h.slug];
                  if (!ch) return null;
                  return (
                    <Link
                      key={h.slug}
                      to={`/chapter/${h.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-red-700">第 {ch.number} 章</div>
                        <div className="truncate text-sm font-bold text-zinc-900">{ch.title}</div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          上次浏览：{new Date(h.visitedAt).toLocaleString('zh-CN')}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-800">
                        已读 {state.chapterProgress[h.slug]?.percent ?? h.percent}%
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Local Data Management */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="text-xs font-bold text-zinc-800">本地学习数据管理</div>
              <p className="mt-1 text-xs text-zinc-600">
                您可以导出 JSON 备份文件，或一键重置所有学习进度与笔记。
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="touch-target inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  导出学习备份 (.json)
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="touch-target inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    清空本地记录
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      resetAllProgress();
                      setConfirmReset(false);
                    }}
                    className="touch-target inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
                  >
                    确认清空所有进度与笔记？
                  </button>
                )}
              </div>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
};
