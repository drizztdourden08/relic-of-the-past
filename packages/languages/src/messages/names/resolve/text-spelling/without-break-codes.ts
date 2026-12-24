/* @layer shared-game @kind logic */
import { BREAK_CODES } from './text-spelling.constants';

const withoutBreakCodes = (text: string): string => text.replace(BREAK_CODES, ' ').trim();

export { withoutBreakCodes };
