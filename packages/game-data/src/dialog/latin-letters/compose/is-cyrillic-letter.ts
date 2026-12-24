/* @layer shared-game @kind logic */
import { CYRILLIC_LETTER } from '../table/letter-table.constants';
import { isLatinLetter } from './is-latin-letter';

const isCyrillicLetter = (char: string): boolean => CYRILLIC_LETTER.test(char) && isLatinLetter(char);

export { isCyrillicLetter };
