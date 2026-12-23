/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { draftProblemOf } from './draft-problem-of';
import type { NameIssue, NameIssuesParams, NameProblem } from './name-drafts.type';
import { storedProblemOf } from './stored-problem-of';

const useNameIssues = ({ drafts, names, reader }: NameIssuesParams): NameIssue[] => useMemo(() => {
  const issues = new Map<string, NameIssue>();
  const add = (key: string, problem: NameProblem | null) => {
    const label = names.index.get(key)?.declaration.label ?? key;
    if (problem && !issues.has(key)) issues.set(key, { ...problem, key, label });
  };
  for (const draft of Object.values(drafts)) {
    const entry = names.index.get(draft.key);
    if (entry) add(draft.key, draftProblemOf(draft, entry, reader));
  }
  for (const [key, entry] of names.index) add(key, storedProblemOf(entry, reader));
  return [...issues.values()];
}, [drafts, names, reader]);

export { useNameIssues };
