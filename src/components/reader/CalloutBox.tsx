import React from 'react';
import { CheckCircle2, Info, AlertTriangle, Lightbulb } from 'lucide-react';
import type { CourseCallout } from '../../types/course';
import { RichInlineText } from './RichInlineText';

export const CalloutBox: React.FC<{ callout: CourseCallout }> = ({ callout }) => {
  const styles = {
    'verified-2026': {
      wrap: 'border-sky-200 bg-sky-50/70',
      title: 'text-sky-900',
      body: 'text-sky-900/90',
      icon: <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600" />,
      badge: '2025–2026 官方规则核实',
      badgeCls: 'bg-sky-100 text-sky-800',
    },
    'benchmark-note': {
      wrap: 'border-amber-200 bg-amber-50/70',
      title: 'text-amber-950',
      body: 'text-amber-950/90',
      icon: <Info className="h-4 w-4 shrink-0 text-amber-600" />,
      badge: '经验参考 / 非保证值',
      badgeCls: 'bg-amber-100 text-amber-800',
    },
    warning: {
      wrap: 'border-red-200 bg-red-50/70',
      title: 'text-red-950',
      body: 'text-red-950/90',
      icon: <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />,
      badge: '避坑提示',
      badgeCls: 'bg-red-100 text-red-800',
    },
    tip: {
      wrap: 'border-zinc-200 bg-zinc-50',
      title: 'text-zinc-900',
      body: 'text-zinc-700',
      icon: <Lightbulb className="h-4 w-4 shrink-0 text-zinc-700" />,
      badge: '实战要点',
      badgeCls: 'bg-zinc-200/70 text-zinc-800',
    },
  }[callout.kind];

  return (
    <div className={`my-4 rounded-xl border p-4 ${styles.wrap}`}>
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        {styles.icon}
        <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${styles.badgeCls}`}>
          {styles.badge}
        </span>
        <h4 className={`text-sm font-bold ${styles.title}`}>{callout.title}</h4>
      </div>
      <p className={`whitespace-pre-line text-sm leading-relaxed ${styles.body}`}>
        <RichInlineText text={callout.body} />
      </p>
    </div>
  );
};
