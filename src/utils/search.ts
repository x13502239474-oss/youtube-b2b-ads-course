import { CHAPTERS } from '../data/courseIndex';
import { CHECKLIST_TASKS } from '../data/checklist';
import { GLOSSARY_ENTRIES } from '../data/glossary';

export interface SearchHit {
  id: string;
  kind: 'chapter' | 'checklist' | 'glossary';
  chapterSlug: string;
  sectionId?: string;
  badge: string;
  title: string;
  snippet: string;
}

function buildSnippet(text: string, query: string): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 110);
  const start = Math.max(0, idx - 32);
  const end = Math.min(text.length, idx + query.length + 72);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < text.length ? '...' : '';
  return `${prefix}${text.slice(start, end)}${suffix}`;
}

export function searchCourseContent(rawQuery: string): SearchHit[] {
  const query = rawQuery.trim();
  if (!query) return [];
  const q = query.toLowerCase();
  const hits: SearchHit[] = [];

  for (const ch of CHAPTERS) {
    const chapterBadge = `第 ${ch.number} 章`;

    if (ch.title.toLowerCase().includes(q) || ch.subtitle.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${ch.id}-title`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        sectionId: 'objectives',
        badge: chapterBadge,
        title: ch.title,
        snippet: buildSnippet(ch.subtitle, query),
      });
    }

    const objJoined = ch.learningObjectives.join(' ');
    if (objJoined.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${ch.id}-obj`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        sectionId: 'objectives',
        badge: `${chapterBadge} · 学习目标`,
        title: ch.title,
        snippet: buildSnippet(objJoined, query),
      });
    }

    const foundText = [
      ...ch.foundations.intro,
      ...ch.foundations.concepts.map((c) => `${c.term} ${c.enTerm ?? ''} ${c.plainExplain} ${c.whyItMatters}`),
    ].join(' ');
    if (foundText.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${ch.id}-found`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        sectionId: 'foundations',
        badge: `${chapterBadge} · 基础知识`,
        title: ch.title,
        snippet: buildSnippet(foundText, query),
      });
    }

    for (const sub of ch.deepDive) {
      const tableText = sub.table
        ? [sub.table.caption ?? '', ...sub.table.headers, ...sub.table.rows.flat()].join(' ')
        : '';
      const calloutText = sub.callouts
        ? sub.callouts.map((c) => `${c.title} ${c.body}`).join(' ')
        : '';
      const combined = [sub.title, ...sub.paragraphs, ...(sub.bullets ?? []), tableText, calloutText].join(' ');
      if (combined.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-${ch.id}-${sub.id}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          sectionId: sub.id,
          badge: `${chapterBadge} · 详细讲解`,
          title: sub.title,
          snippet: buildSnippet(combined, query),
        });
      }
    }

    for (const block of ch.practicalSteps) {
      const text = [
        block.title,
        block.summary,
        ...block.steps.map((s) => `${s.title} ${s.detail} ${s.menuPath ?? ''} ${s.tip ?? ''}`),
      ].join(' ');
      if (text.toLowerCase().includes(q)) {
        hits.push({
          id: `hit-${ch.id}-${block.id}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          sectionId: block.id,
          badge: `${chapterBadge} · 实际操作`,
          title: block.title,
          snippet: buildSnippet(text, query),
        });
      }
    }

    const appText = [
      ch.realWorldApplication.scenarioTitle,
      ch.realWorldApplication.context,
      ...ch.realWorldApplication.walkthrough,
      ch.realWorldApplication.whyItWorks,
    ].join(' ');
    if (appText.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${ch.id}-app`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        sectionId: 'application',
        badge: `${chapterBadge} · 实际应用`,
        title: ch.realWorldApplication.scenarioTitle,
        snippet: buildSnippet(appText, query),
      });
    }

    const faqText = ch.faq.map((f) => `${f.question} ${f.cause} ${f.solution}`).join(' ');
    if (faqText.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${ch.id}-faq`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        sectionId: 'faq',
        badge: `${chapterBadge} · 常见问题`,
        title: ch.title,
        snippet: buildSnippet(faqText, query),
      });
    }
  }

  for (const task of CHECKLIST_TASKS) {
    const combined = `${task.title} ${task.detail} ${task.tag}`;
    if (combined.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-${task.id}`,
        kind: 'checklist',
        chapterSlug: task.chapterSlug,
        sectionId: task.sectionId,
        badge: `实战清单 · ${task.tag}`,
        title: task.title,
        snippet: buildSnippet(task.detail, query),
      });
    }
  }

  for (const g of GLOSSARY_ENTRIES) {
    const combined = `${g.term} ${g.enTerm} ${g.plainDefinition} ${g.b2bContext}`;
    if (combined.toLowerCase().includes(q)) {
      hits.push({
        id: `hit-glossary-${g.enTerm}`,
        kind: 'glossary',
        chapterSlug: g.chapterSlug,
        sectionId: 'foundations',
        badge: `术语 · ${g.category}`,
        title: `${g.term} (${g.enTerm})`,
        snippet: buildSnippet(`${g.plainDefinition} ${g.b2bContext}`, query),
      });
    }
  }

  return hits.slice(0, 40);
}
