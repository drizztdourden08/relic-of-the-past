/* @layer renderer-components @kind logic */
import type { EntryIssue } from '@rotp/languages';

const englishIssue = (issue: EntryIssue): string => {
  if (issue.kind === 'char-not-in-alphabet') return `Letter not in the font: ${issue.ch}`;
  if (issue.kind === 'ref-unresolved') return `Unknown name: ${issue.key}`;
  return `${issue.key} has no form ${issue.form}`;
};

export { englishIssue };
