// Shown by the `learnings` block. Written as a team, grouped by category.
// Placeholders until the team writes the real ones (task 13).

import type { Learning, LearningCategory } from './types.ts';

export const learningCategories: Record<LearningCategory, string> = {
  technical: 'Technical',
  teamwork: 'Teamwork',
  process: 'Process',
};

export const learnings: Learning[] = [
  {
    category: 'technical',
    title: '[Technical lesson]',
    body: '[What worked, what didn’t, and why]',
    status: 'draft',
  },
  {
    category: 'technical',
    title: '[Design decision we’d revisit]',
    body: '[The decision, what we learned, and what we’d do instead]',
    status: 'draft',
  },
  {
    category: 'teamwork',
    title: '[Teamwork lesson]',
    body: '[How we split the work across software, hardware, and animation]',
    status: 'draft',
  },
  {
    category: 'process',
    title: '[Process lesson]',
    body: '[Planning, testing, or scheduling lessons]',
    status: 'draft',
  },
];
