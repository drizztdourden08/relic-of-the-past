/* @layer renderer-lib @kind logic */
import { outdoorScreenOf, resolveCurrentScreen } from '@rotp/game-data';
import type { MapState, ScreenRecord, SpecialPlace } from '@rotp/game-data';

const screenHere = (map: MapState, special: SpecialPlace | null): ScreenRecord | null =>
  resolveCurrentScreen({ ...map, overworldScreenIndex: special?.screens[0] ?? outdoorScreenOf(map) });

export { screenHere };
