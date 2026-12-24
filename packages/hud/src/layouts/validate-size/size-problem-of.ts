/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { MAX_DEPTH, MAX_ENTRIES, MAX_TEXT_LENGTH, MAX_VALUES } from './validate-size.constants';
import type { HudIssue } from '../issue-texts';

interface Visit { value: unknown; path: string; depth: number }

const problemAt = ({ value, path, depth }: Visit): HudIssue | null => {
  if (depth > MAX_DEPTH) return { path: path.slice(0, MAX_DEPTH), message: ISSUE.tooDeep(MAX_DEPTH) };
  const entries = typeof value === 'object' && value !== null ? Object.keys(value).length : 0;
  if (entries > MAX_ENTRIES) return { path, message: ISSUE.tooManyEntries(entries, MAX_ENTRIES) };
  if (typeof value === 'string' && value.length > MAX_TEXT_LENGTH) {
    return { path, message: ISSUE.textTooLong(value.length, MAX_TEXT_LENGTH) };
  }
  return null;
};

const insideOf = ({ value, path, depth }: Visit): Visit[] => {
  if (typeof value !== 'object' || value === null) return [];
  const isList = Array.isArray(value);
  return Object.entries(value).map(([key, inner]: [string, unknown]) => (
    { value: inner, path: isList ? `${path}[${key}]` : `${path}.${key}`, depth: depth + 1 }
  ));
};

const sizeProblemOf = (layout: unknown): HudIssue | null => {
  const waiting: Visit[] = [{ value: layout, path: 'layout', depth: 0 }];
  let seen = 0;
  for (let next = waiting.pop(); next; next = waiting.pop()) {
    const problem = problemAt(next);
    if (problem) return problem;
    seen += 1;
    const inside = insideOf(next);
    if (seen + waiting.length + inside.length > MAX_VALUES) {
      return { path: 'layout', message: ISSUE.tooManyValues(MAX_VALUES) };
    }
    waiting.push(...inside);
  }
  return null;
};

export { sizeProblemOf };
