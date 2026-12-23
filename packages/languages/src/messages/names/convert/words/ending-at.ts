/* @layer shared-game @kind logic */
import { endsWord } from './ends-word';
import { isWordGlyph } from './is-word-glyph';
import type { WordHabits } from './word-habits.type';

const endingAt = (run: string, end: number, habits: WordHabits): string | null => {
  if (endsWord(run, end, habits)) return '';
  let cursor = end;
  while (isWordGlyph(run[cursor])) cursor += 1;
  const ending = run.slice(end, cursor);
  return habits.endings?.test(ending) === true ? ending : null;
};

export { endingAt };
