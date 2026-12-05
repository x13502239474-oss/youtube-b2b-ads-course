import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CHAPTERS } from '../data/courseIndex';

export interface ChapterProgressEntry {
  scrollY: number;
  percent: number;
  lastSectionId?: string;
  updatedAt: number;
}

export interface RecentHistoryEntry {
  slug: string;
  visitedAt: number;
  percent: number;
}

export interface BookmarkItem {
  id: string;
  slug: string;
  sectionId?: string;
  title: string;
  excerpt: string;
  createdAt: number;
}

export interface NoteItem {
  id: string;
  slug: string;
  chapterTitle: string;
  content: string;
  updatedAt: number;
}

export interface LearningState {
  completedChapters: string[];
  chapterProgress: Record<string, ChapterProgressEntry>;
  recentHistory: RecentHistoryEntry[];
  bookmarks: BookmarkItem[];
  notes: NoteItem[];
  completedChecklistIds: string[];
  fontSize: 'base' | 'lg';
}

const STORAGE_KEY = 'yt-b2b-course-v1';

const DEFAULT_STATE: LearningState = {
  completedChapters: [],
  chapterProgress: {},
  recentHistory: [],
  bookmarks: [],
  notes: [],
  completedChecklistIds: [],
  fontSize: 'base',
};

function loadInitialState(): LearningState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      chapterProgress:
        parsed.chapterProgress && typeof parsed.chapterProgress === 'object'
          ? parsed.chapterProgress
          : {},
      recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      completedChecklistIds: Array.isArray(parsed.completedChecklistIds)
        ? parsed.completedChecklistIds
        : [],
      fontSize: parsed.fontSize === 'lg' ? 'lg' : 'base',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface LearningContextValue {
  state: LearningState;
  overallProgressPercent: number;
  lastActiveChapterSlug: string | null;
  toggleChapterCompleted: (slug: string) => void;
  updateChapterProgress: (
    slug: string,
    patch: { scrollY?: number; percent?: number; lastSectionId?: string }
  ) => void;
  recordChapterVisit: (slug: string) => void;
  toggleBookmark: (item: Omit<BookmarkItem, 'createdAt'>) => void;
  isBookmarked: (id: string) => boolean;
  removeBookmark: (id: string) => void;
  saveChapterNote: (slug: string, chapterTitle: string, content: string) => void;
  deleteNote: (id: string) => void;
  toggleChecklistTask: (id: string) => void;
  setFontSize: (size: 'base' | 'lg') => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => boolean;
  resetAllProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private mode failures gracefully
    }
  }, [state]);

  const toggleChapterCompleted = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(slug);
      const completedChapters = exists
        ? prev.completedChapters.filter((s) => s !== slug)
        : [...prev.completedChapters, slug];
      const existingProgress = prev.chapterProgress[slug];
      return {
        ...prev,
        completedChapters,
        chapterProgress: {
          ...prev.chapterProgress,
          [slug]: {
            scrollY: existingProgress?.scrollY ?? 0,
            percent: exists ? existingProgress?.percent ?? 0 : 100,
            lastSectionId: existingProgress?.lastSectionId,
            updatedAt: Date.now(),
          },
        },
      };
    });
  }, []);

  const updateChapterProgress = useCallback(
    (slug: string, patch: { scrollY?: number; percent?: number; lastSectionId?: string }) => {
      setState((prev) => {
        const current = prev.chapterProgress[slug] ?? {
          scrollY: 0,
          percent: 0,
          updatedAt: Date.now(),
        };
        const nextPercent = Math.max(
          current.percent,
          Math.min(100, Math.round(patch.percent ?? current.percent))
        );
        const nextScrollY = patch.scrollY !== undefined ? patch.scrollY : current.scrollY;
        const nextSection = patch.lastSectionId ?? current.lastSectionId;
        if (
          Math.abs(nextScrollY - current.scrollY) < 8 &&
          nextPercent === current.percent &&
          nextSection === current.lastSectionId
        ) {
          return prev;
        }
        return {
          ...prev,
          chapterProgress: {
            ...prev.chapterProgress,
            [slug]: {
              scrollY: nextScrollY,
              percent: nextPercent,
              lastSectionId: nextSection,
              updatedAt: Date.now(),
            },
          },
          recentHistory: prev.recentHistory.map((h) =>
            h.slug === slug ? { ...h, percent: nextPercent } : h
          ),
        };
      });
    },
    []
  );

  const recordChapterVisit = useCallback((slug: string) => {
    setState((prev) => {
      const percent = prev.chapterProgress[slug]?.percent ?? 0;
      const filtered = prev.recentHistory.filter((item) => item.slug !== slug);
      const nextHistory: RecentHistoryEntry[] = [
        { slug, visitedAt: Date.now(), percent },
        ...filtered,
      ].slice(0, 10);
      return {
        ...prev,
        recentHistory: nextHistory,
      };
    });
  }, []);

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'createdAt'>) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id);
      if (exists) {
        return {
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.id !== item.id),
        };
      }
      return {
        ...prev,
        bookmarks: [{ ...item, createdAt: Date.now() }, ...prev.bookmarks],
      };
    });
  }, []);

  const isBookmarked = useCallback(
    (id: string) => state.bookmarks.some((b) => b.id === id),
    [state.bookmarks]
  );

  const removeBookmark = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b.id !== id),
    }));
  }, []);

  const saveChapterNote = useCallback((slug: string, chapterTitle: string, content: string) => {
    const trimmed = content.trim();
    setState((prev) => {
      const noteId = `note-${slug}`;
      if (!trimmed) {
        return {
          ...prev,
          notes: prev.notes.filter((n) => n.id !== noteId),
        };
      }
      const existing = prev.notes.find((n) => n.id === noteId);
      if (existing) {
        return {
          ...prev,
          notes: prev.notes.map((n) =>
            n.id === noteId ? { ...n, content: trimmed, updatedAt: Date.now() } : n
          ),
        };
      }
      return {
        ...prev,
        notes: [
          {
            id: noteId,
            slug,
            chapterTitle,
            content: trimmed,
            updatedAt: Date.now(),
          },
          ...prev.notes,
        ],
      };
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  }, []);

  const toggleChecklistTask = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.completedChecklistIds.includes(id);
      return {
        ...prev,
        completedChecklistIds: exists
          ? prev.completedChecklistIds.filter((item) => item !== id)
          : [...prev.completedChecklistIds, id],
      };
    });
  }, []);

  const setFontSize = useCallback((fontSize: 'base' | 'lg') => {
    setState((prev) => ({ ...prev, fontSize }));
  }, []);

  const exportBackupJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importBackupJson = useCallback((raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Partial<LearningState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState({
        completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
        chapterProgress:
          parsed.chapterProgress && typeof parsed.chapterProgress === 'object'
            ? parsed.chapterProgress
            : {},
        recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory : [],
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        completedChecklistIds: Array.isArray(parsed.completedChecklistIds)
          ? parsed.completedChecklistIds
          : [],
        fontSize: parsed.fontSize === 'lg' ? 'lg' : 'base',
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const overallProgressPercent = Math.round(
    (state.completedChapters.length / CHAPTERS.length) * 100
  );

  const lastActiveChapterSlug = state.recentHistory[0]?.slug ?? null;

  return (
    <LearningContext.Provider
      value={{
        state,
        overallProgressPercent,
        lastActiveChapterSlug,
        toggleChapterCompleted,
        updateChapterProgress,
        recordChapterVisit,
        toggleBookmark,
        isBookmarked,
        removeBookmark,
        saveChapterNote,
        deleteNote,
        toggleChecklistTask,
        setFontSize,
        exportBackupJson,
        importBackupJson,
        resetAllProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearningStore(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearningStore must be used inside LearningProvider');
  }
  return ctx;
}
