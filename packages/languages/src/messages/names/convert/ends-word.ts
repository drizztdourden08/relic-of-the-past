/* @layer shared-game @kind logic */
import { joinsWord } from './joins-word';

const endsWord = (run: string, end: number): boolean => !joinsWord(run[end], run[end - 1]);

export { endsWord };
