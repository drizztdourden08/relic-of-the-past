/* @layer renderer-lib @kind logic */
import { resolveCurrentScreen } from '@rotp/game-data';
import type { ScreenQuery, ScreenRecord, SpecialPlace } from '@rotp/game-data';

const screenHere = (query: ScreenQuery, special: SpecialPlace | null): ScreenRecord | null =>
  resolveCurrentScreen(special ? { ...query, overworldScreenIndex: special.screens[0] ?? query.overworldScreenIndex } : query);

export { screenHere };
