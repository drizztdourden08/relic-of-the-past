/* @layer shared-hud @kind logic */
import { MAX_DEPTH, MAX_ENTRIES, MAX_TEXT_LENGTH, MAX_VALUES } from './validate-size.constants';

interface Visit { value: unknown; path: string; depth: number }

const problemAt = ({ value, path, depth }: Visit): string | null => {
  if (depth > MAX_DEPTH) return `${path.slice(0, MAX_DEPTH)}: nested more than ${MAX_DEPTH} levels deep`;
  const entries = typeof value === 'object' && value !== null ? Object.keys(value).length : 0;
  if (entries > MAX_ENTRIES) return `${path}: ${entries} entries, over the ${MAX_ENTRIES} limit`;
  if (typeof value === 'string' && value.length > MAX_TEXT_LENGTH) {
    return `${path}: a text of ${value.length} characters, over the ${MAX_TEXT_LENGTH} limit`;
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

const sizeProblemOf = (layout: unknown): string | null => {
  const waiting: Visit[] = [{ value: layout, path: 'layout', depth: 0 }];
  let seen = 0;
  for (let next = waiting.pop(); next; next = waiting.pop()) {
    const problem = problemAt(next);
    if (problem) return problem;
    seen += 1;
    const inside = insideOf(next);
    if (seen + waiting.length + inside.length > MAX_VALUES) return `layout: more than ${MAX_VALUES} values in one document`;
    waiting.push(...inside);
  }
  return null;
};

export { sizeProblemOf };
