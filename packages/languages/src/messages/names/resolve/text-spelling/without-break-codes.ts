/* @layer shared-game @kind logic */
import { BREAK_CODES, HYPHEN_BREAKS } from './text-spelling.constants';

const withoutBreakCodes = (text: string): string => (
  text.replace(HYPHEN_BREAKS, '').replace(BREAK_CODES, ' ').trim()
);

export { withoutBreakCodes };
