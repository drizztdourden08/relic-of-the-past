/* @layer bridge-wasm @kind logic */
import { outdoorWindowsOf } from '@rotp/game-data';
import type { OutdoorWindow } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { PlacedWindow } from './windows.type';

const holds = ({ object, x, y }: FoundObject, { left, top }: OutdoorWindow): boolean =>
  left >= x && top >= y && left < x + object.cols * TILE_PX && top < y + object.rows * TILE_PX;

const placedWindows = (screenId: number, objects: readonly FoundObject[]): PlacedWindow[] => {
  const windows = outdoorWindowsOf(screenId).map((window) => ({ window, key: objects.find((found) => found.object.lamps.length > 0 && holds(found, window))?.key ?? `area ${String(screenId)}` }));
  const cold = new Set(windows.filter(({ window }) => window.drawing.glow.some(({ color, strength }) => color !== 'warm' || strength < 1)).map(({ key }) => key));
  return windows.map((placed) => ({ ...placed, habit: cold.has(placed.key) ? 'steady' : 'house' }));
};

export { placedWindows };
