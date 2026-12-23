/* @layer shared-game @kind logic */
import { MAX_SUFFIX_LETTERS } from './convert.constants';

const LETTER = /\p{L}|\p{N}/u;

const isWordGlyph = (glyph: string | undefined): boolean => glyph !== undefined && LETTER.test(glyph);

const startsWord = (run: string, at: number): boolean => !isWordGlyph(run[at - 1]);

const endsWord = (run: string, end: number): boolean => !isWordGlyph(run[end]);

const suffixAfter = (run: string, end: number): string | null => {
  let cursor = end;
  while (isWordGlyph(run[cursor])) cursor += 1;
  const length = cursor - end;
  return length > 0 && length <= MAX_SUFFIX_LETTERS ? run.slice(end, cursor) : null;
};

export { endsWord, startsWord, suffixAfter };
