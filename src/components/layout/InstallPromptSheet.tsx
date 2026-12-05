import React from 'react';
import { X, Share, PlusSquare, Download, CheckCircle2 } from 'lucide-react';
import { usePwaInstall } from '../../hooks/usePwaInstall';

interface InstallPromptSheetProps {
  open: boolean;
  onClose: () => void;
}

export const InstallPromptSheet: React.FC<InstallPromptSheetProps> = ({ open, onClose }) => {
  const { canNativeInstall, isStandalone, isIos, promptInstall } = usePwaInstall();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="安装课程 PWA 到桌面或手机主屏幕"
        onClick={(e) => e.stopPropagation()}
        className="safe-bottom safe-x w-full max-w-md rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-9 items-center justify-center rounded-lg bg-red-600 text-xs font-extrabold text-white">
              YT
            </span>
            <h3 className="text-base font-bold text-zinc-900">安装课程应用到主屏幕</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭安装引导"
            className="touch-target inline-flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isStandalone ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              当前已处于独立 PWA 应用模式
            </div>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">
              所有 7 章图文课程、SVG 图解与本地笔记清单均已离线缓存，无网络时也可随时阅读。
            </p>
          </div>
        ) : canNativeInstall ? (
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-zinc-600">
              点击下方按钮即可把《YouTube 高客单 B2B 投流实战课程》安装到桌面或手机主屏幕，支持独立窗口打开与离线阅读。
            </p>
            <button
              type="button"
              onClick={async () => {
                await promptInstall();
                onClose();
              }}
              className="touch-target flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700"
            >
              <Download className="h-4 w-4" />
              立即安装 PWA 应用
            </button>
          </div>
        ) : isIos ? (
          <div className="space-y-3 text-sm text-zinc-700">
            <p className="leading-relaxed">
              在 iPhone / iPad 的 <strong>Safari 浏览器</strong>中安装为独立 App（已完整适配灵动岛与刘海安全区）：
            </p>
            <ol className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-xs leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-bold text-white">
                  1
                </span>
                <span>
                  点击 Safari 底部工具栏的 <Share className="mx-0.5 inline h-3.5 w-3.5 text-sky-600" />{' '}
                  <strong>分享按钮</strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-bold text-white">
                  2
                </span>
                <span>
                  向上滑动菜单，选择 <PlusSquare className="mx-0.5 inline h-3.5 w-3.5 text-zinc-900" />{' '}
                  <strong>添加到主屏幕 (Add to Home Screen)</strong>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[11px] font-bold text-white">
                  3
                </span>
                <span>点击右上角「添加」，即可从桌面图标全屏启动并离线学习。</span>
              </li>
            </ol>
          </div>
        ) : (
          <div className="space-y-2 text-sm text-zinc-600">
            <p className="leading-relaxed">
              请在 Chrome / Edge 浏览器地址栏右侧点击 <strong>“安装应用”图标</strong>（或在手机浏览器菜单选择「添加到主屏幕」），即可离线使用本课程工作台。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
