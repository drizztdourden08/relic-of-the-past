/* @layer shared-game @kind logic */
import { joinsWord } from './joins-word';
import type { WordHabits } from './word-habits.type';

const endsWord = (run: string, end: number, { endsBefore }: WordHabits): boolean => (
  !joinsWord(run[end], run[end - 1]) || endsBefore?.test(run.slice(end)) === true
);

export { endsWord };
