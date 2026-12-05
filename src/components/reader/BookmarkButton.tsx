import React from 'react';
import { Bookmark } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface BookmarkButtonProps {
  id: string;
  slug: string;
  sectionId?: string;
  title: string;
  excerpt: string;
  compact?: boolean;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  id,
  slug,
  sectionId,
  title,
  excerpt,
  compact = false,
}) => {
  const { isBookmarked, toggleBookmark } = useLearningStore();
  const saved = isBookmarked(id);

  return (
    <button
      type="button"
      onClick={() => toggleBookmark({ id, slug, sectionId, title, excerpt })}
      aria-label={saved ? `取消收藏 ${title}` : `收藏 ${title}`}
      className={`touch-target inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
        saved
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
      }`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-red-600 text-red-600' : ''}`} />
      {!compact && <span>{saved ? '已收藏' : '收藏'}</span>}
    </button>
  );
};
