import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  CheckSquare,
  User,
  Search,
  Download,
  ChevronLeft,
  PanelLeft,
} from 'lucide-react';
import { CourseTocTree } from './CourseTocTree';
import { InstallPromptSheet } from './InstallPromptSheet';
import { useLearningStore } from '../../store/useLearningStore';

interface AppShellProps {
  children: React.ReactNode;
  activeChapterSlug?: string;
  topTitle?: string;
  onOpenMobileToc?: () => void;
  readingProgressPercent?: number;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  activeChapterSlug,
  topTitle,
  onOpenMobileToc,
  readingProgressPercent,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { overallProgressPercent } = useLearningStore();
  const [installOpen, setInstallOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isChapter = location.pathname.startsWith('/chapter/');

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else if (isChapter) {
      navigate('/catalog');
    } else {
      navigate('/');
    }
  };

  const navItems = [
    { to: '/', label: '工作台', icon: Home },
    { to: '/catalog', label: '目录', icon: BookOpen },
    { to: '/checklist', label: '清单', icon: CheckSquare },
    { to: '/hub', label: '学习中心', icon: User },
  ];

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      {/* Top Safe-Area Header */}
      <header className="safe-top safe-x sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            {!isHome ? (
              <button
                type="button"
                onClick={handleBack}
                aria-label="返回上一页"
                className="touch-target inline-flex items-center justify-center rounded-lg px-2 text-zinc-700 transition-colors hover:bg-zinc-100"
              >
                <ChevronLeft className="h-5 w-5" />
                <span className="hidden text-xs font-semibold sm:inline">返回</span>
              </button>
            ) : (
              <Link to="/" className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-9 items-center justify-center rounded-lg bg-red-600 shadow-2xs">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-sm font-extrabold tracking-tight text-zinc-900">
                    YT B2B 投流实战
                  </span>
                </div>
              </Link>
            )}

            {!isHome && (
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-zinc-900">
                  {topTitle ?? 'YouTube 高客单 B2B 投流实战课程'}
                </div>
              </div>
            )}
          </div>

          {/* Desktop Navigation Pills */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-red-50 text-red-700'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            {isChapter && onOpenMobileToc && (
              <button
                type="button"
                onClick={onOpenMobileToc}
                aria-label="打开本章与课程目录"
                className="touch-target inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 lg:hidden"
              >
                <PanelLeft className="h-4 w-4" />
                <span>目录</span>
              </button>
            )}

            <Link
              to="/hub?tab=search"
              aria-label="全文搜索"
              className="touch-target inline-flex items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            >
              <Search className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setInstallOpen(true)}
              aria-label="离线安装 PWA"
              className="touch-target inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100"
            >
              <Download className="h-3.5 w-3.5 text-red-600" />
              <span className="hidden sm:inline">安装 App</span>
            </button>
          </div>
        </div>

        {/* Reading progress hairline inside chapter */}
        {typeof readingProgressPercent === 'number' && (
          <div className="h-0.5 w-full bg-zinc-100">
            <div
              className="h-full bg-red-600 transition-all duration-150"
              style={{ width: `${readingProgressPercent}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content Grid */}
      <div className="safe-x mx-auto flex max-w-7xl">
        {/* Desktop Persistent Course Sidebar */}
        <aside className="hidden w-80 shrink-0 border-r border-zinc-200 bg-zinc-50/50 lg:block">
          <div className="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto clean-scroll p-4">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-bold tracking-wide text-zinc-500">
                课程导航目录
              </span>
              <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-[11px] font-bold text-zinc-800">
                总进度 {overallProgressPercent}%
              </span>
            </div>
            <CourseTocTree activeSlug={activeChapterSlug} />
          </div>
        </aside>

        {/* Primary View Content */}
        <main className="min-w-0 flex-1 px-4 pt-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar respecting Home Indicator */}
      <nav
        aria-label="移动端底部导航"
        className="safe-bottom safe-x fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 backdrop-blur-sm lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `touch-target flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold transition-colors ${
                    isActive ? 'text-red-600' : 'text-zinc-500 hover:text-zinc-900'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <InstallPromptSheet open={installOpen} onClose={() => setInstallOpen(false)} />
    </div>
  );
};
