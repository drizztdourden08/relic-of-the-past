/* @layer shared-game-data @kind logic */
import { BORDER_FIT_FILES, DARK_WORLD_BIT } from './border-fits.constants';
import type { BorderSpot } from './border-fits.type';

/** What still looks wrong at the borders of one world: the spots no mend has removed. */
const borderSpots = (isDarkWorld: boolean): readonly BorderSpot[] =>
  (Object.values(BORDER_FIT_FILES)[0]?.spots ?? []).filter(({ from, mended }) => !mended && ((from & DARK_WORLD_BIT) !== 0) === isDarkWorld);

export { borderSpots };
