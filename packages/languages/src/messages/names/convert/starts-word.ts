/* @layer shared-game @kind logic */
import { joinsWord } from './joins-word';

const startsWord = (run: string, at: number): boolean => !joinsWord(run[at - 1], run[at]);

export { startsWord };
