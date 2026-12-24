/* @layer shared-game @kind logic */
import { CYRILLIC_LETTER, LATE_SYMBOLS } from './letter-table.constants';

/** A letter the apps that read only set format 3 have no drawing for. */
const isLateLetter = (char: string): boolean => LATE_SYMBOLS.has(char) || CYRILLIC_LETTER.test(char);

export { isLateLetter };
