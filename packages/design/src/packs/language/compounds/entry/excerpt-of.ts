/* @layer renderer-components @kind logic */
import type { Token, LegacyVariableIndex as VariableIndex } from '@rotp/languages';
import { EXCERPT_LEAD, EXCERPT_LIMIT } from './entry.constants';
import { proseOf } from './entry-prose';
import { splitByMatch } from './split-by-match';

const startNear = (line: string, needle: string): number => {
  const [before, match] = splitByMatch(line, needle);
  if (before === undefined || match === undefined) return 0;
  return before.length + match.length <= EXCERPT_LIMIT / 2 ? 0 : Math.max(0, before.length - EXCERPT_LEAD);
};

const excerptOf = (tokens: Token[], index: VariableIndex, needle: string): string => {
  const line = proseOf(tokens, index).replace(/\s+/g, ' ').trim();
  const from = startNear(line, needle);
  const shown = line.slice(from, from + EXCERPT_LIMIT);
  const tail = from + EXCERPT_LIMIT < line.length ? '...' : '';
  return `${from > 0 ? '...' : ''}${tail ? shown.trimEnd() : shown}${tail}`;
};

export { excerptOf };
