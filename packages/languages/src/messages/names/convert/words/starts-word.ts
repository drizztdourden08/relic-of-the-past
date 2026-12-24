/* @layer shared-game @kind logic */
import { joinsWord } from './joins-word';
import type { WordHabits } from './word-habits.type';

const startsWord = (run: string, at: number, { startsAfter }: WordHabits): boolean => (
  !joinsWord(run[at - 1], run[at]) || startsAfter?.test(run.slice(0, at)) === true
);

export { startsWord };
