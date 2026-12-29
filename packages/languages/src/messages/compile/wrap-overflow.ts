/* @layer shared-game @kind logic */
import type { GlyphMetrics } from '../layout/types';
import { splitLines } from '../lines';
import { rewrapEntry } from '../names/fit/rewrap-entry';
import type { Token } from '../types';

const wrapOverflow = (tokens: Token[], metrics: GlyphMetrics): Token[] | null => {
  const over = splitLines(tokens, metrics, []).filter((line) => line.overflow).map((line) => line.index);
  return over.length === 0 ? tokens : rewrapEntry(tokens, { metrics, glossary: [] }, new Set(over));
};

export { wrapOverflow };
