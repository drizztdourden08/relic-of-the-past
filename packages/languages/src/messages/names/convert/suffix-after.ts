/* @layer shared-game @kind logic */
import { MAX_SUFFIX_LETTERS } from './convert.constants';
import { isWordGlyph } from './is-word-glyph';

const suffixAfter = (run: string, end: number): string | null => {
  let cursor = end;
  while (isWordGlyph(run[cursor])) cursor += 1;
  const length = cursor - end;
  return length > 0 && length <= MAX_SUFFIX_LETTERS ? run.slice(end, cursor) : null;
};

export { suffixAfter };
