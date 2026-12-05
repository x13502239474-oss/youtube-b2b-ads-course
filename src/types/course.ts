export type DiagramId =
  | 'cross-screen-intent'
  | 'tracking-oci-arch'
  | 'landing-page-wireframe'
  | 'abcd-timeline'
  | 'demand-gen-channel-mockup'
  | 'four-audiences-matrix'
  | 'funnel-metrics-benchmark'
  | 'laser-case-30day-chart';

export type CalloutKind = 'verified-2026' | 'benchmark-note' | 'warning' | 'tip';

export interface CourseTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface CourseCallout {
  kind: CalloutKind;
  title: string;
  body: string;
}

export interface ComparisonPair {
  label: string;
  leftTitle: string;
  leftText: string;
  rightTitle: string;
  rightText: string;
}

export interface DeepDiveSubSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: CourseTable;
  diagramId?: DiagramId;
  callouts?: CourseCallout[];
  comparisons?: ComparisonPair[];
}

export interface FoundationConcept {
  term: string;
  enTerm?: string;
  plainExplain: string;
  whyItMatters: string;
}

export interface PracticalStepItem {
  stepNumber: number;
  title: string;
  detail: string;
  menuPath?: string;
  tip?: string;
}

export interface PracticalBlock {
  id: string;
  title: string;
  summary: string;
  steps: PracticalStepItem[];
}

export interface FaqItem {
  question: string;
  cause: string;
  solution: string;
}

export interface ChapterData {
  id: string;
  number: number;
  slug: string;
  stageId: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  deliverable: string;
  learningObjectives: string[];
  foundations: {
    intro: string[];
    concepts: FoundationConcept[];
  };
  deepDive: DeepDiveSubSection[];
  practicalSteps: PracticalBlock[];
  realWorldApplication: {
    scenarioTitle: string;
    context: string;
    walkthrough: string[];
    whyItWorks: string;
  };
  faq: FaqItem[];
  summary: {
    keyTakeaways: string[];
    nextStepHint: string;
  };
}

export interface StageMeta {
  id: string;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  goal: string;
  chapterSlugs: string[];
}

export interface ChecklistTask {
  id: string;
  stageId: string;
  chapterSlug: string;
  sectionId: string;
  title: string;
  detail: string;
  tag: string;
}

export interface GlossaryEntry {
  term: string;
  enTerm: string;
  category: string;
  plainDefinition: string;
  b2bContext: string;
  chapterSlug: string;
}
