/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { doorSpots } from './door-spots';
import { windowSpots } from './window-spots';
import type { LightSpot } from './windows.type';

const lightSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] =>
  [...doorSpots(screenId, objects, area), ...windowSpots(screenId, objects, area)];

export { lightSpots };
