/* @layer renderer-components @kind logic */
import type { Token } from '@rotp/languages';
import { LINE_DRAFTS_PREFIX, NO_SET_WORK, NO_WORK } from './line-work.constants';
import type { LineWork, SetWork } from './line-work.type';

const isTokens = (value: unknown): value is Token[] =>
  Array.isArray(value) && value.every((token) => typeof token === 'object' && token !== null && 't' in token);

const read = (setId: string): SetWork => {
  try {
    const raw = localStorage.getItem(`${LINE_DRAFTS_PREFIX}${setId}`);
    const parsed: unknown = raw === null ? null : JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return NO_SET_WORK;
    const lines: Record<number, LineWork> = {};
    for (const [id, tokens] of Object.entries(parsed)) {
      if (isTokens(tokens)) lines[Number(id)] = { ...NO_WORK, tokens };
    }
    return lines;
  } catch {
    return NO_SET_WORK;
  }
};

const write = (setId: string, lines: SetWork): void => {
  const unsaved = Object.entries(lines).flatMap(([id, work]) => (work.tokens === null ? [] : [[id, work.tokens]]));
  try {
    if (unsaved.length === 0) localStorage.removeItem(`${LINE_DRAFTS_PREFIX}${setId}`);
    else localStorage.setItem(`${LINE_DRAFTS_PREFIX}${setId}`, JSON.stringify(Object.fromEntries(unsaved)));
  } catch {
    return;
  }
};

const lineDrafts = { read, write };

export { lineDrafts };
