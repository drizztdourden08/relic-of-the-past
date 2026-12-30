/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { doorSpots } from './door-spots';
import { windowSpots } from './window-spots';
import { SPREAD_PX } from './windows.constants';
import type { LightSpot } from './windows.type';

const isInside = (pane: LightSpot, door: LightSpot): boolean => {
  const across = pane.x + pane.sheet.width / 2 - door.x - SPREAD_PX, down = pane.y + pane.sheet.height / 2 - door.y - SPREAD_PX;
  return across > 0 && down > 0 && across < door.sheet.width - SPREAD_PX * 2 && down < door.sheet.height - SPREAD_PX * 2;
};

const lightSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] => {
  const doors = doorSpots(screenId, objects, area);
  return [...doors, ...windowSpots(screenId, objects, area).filter((pane) => !doors.some((door) => isInside(pane, door)))];
};

export { lightSpots };
