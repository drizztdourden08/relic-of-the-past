/* @layer shared-game @kind constants */
import { BLANK_TILE, BOTTOM_HALF, SECOND_BANK } from './japanese-layout.constants';

const BLANKS: ReadonlySet<number> = new Set([
  BLANK_TILE, BLANK_TILE + BOTTOM_HALF, SECOND_BANK + BLANK_TILE, SECOND_BANK + BLANK_TILE + BOTTOM_HALF,
]);

export { BLANKS };
