/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { doorSpots } from './door-spots';
import { windowSpots } from './window-spots';
import type { LightSpot } from './windows.type';

const isInside = ({ x, y, core }: LightSpot, { hole }: LightSpot): boolean => {
  const across = x + core.width / 2, down = y + core.height / 2;
  return hole !== null && across > hole.left && across < hole.right && down > hole.top && down < hole.bottom;
};

const lightSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] => {
  const doors = doorSpots(screenId, objects, area);
  const windows = windowSpots(screenId, objects, area).filter((pane) => !doors.some((door) => isInside(pane, door)));
  const litOvernight = new Set(objects.filter(({ object }) => object.litOvernight).map(({ key }) => key));
  return [...doors, ...windows].map((spot) => litOvernight.has(spot.key) ? { ...spot, habit: 'steady' } : spot);
};

export { lightSpots };
