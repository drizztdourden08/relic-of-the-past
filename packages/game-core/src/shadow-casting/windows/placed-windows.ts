/* @layer bridge-wasm @kind logic */
import { outdoorWindowsOf } from '@rotp/game-data';
import type { OutdoorWindow } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { seedOf } from './seed-of';
import type { PlacedWindow } from './windows.type';

const holds = ({ object, x, y }: FoundObject, { left, top, drawing }: OutdoorWindow): boolean => {
  const across = left + drawing.width / 2, down = top + drawing.height / 2;
  return across >= x && down >= y && across < x + object.cols * TILE_PX && down < y + object.rows * TILE_PX;
};

const isCold = ({ drawing }: OutdoorWindow): boolean => drawing.glow.some(({ color, strength }) => color !== 'warm' || strength < 1);

const placedWindows = (screenId: number, objects: readonly FoundObject[]): PlacedWindow[] => {
  const windows = outdoorWindowsOf(screenId).map((window) => ({ window, key: objects.find((found) => holds(found, window))?.key ?? `area ${String(screenId)}` }));
  const cold = new Set(windows.filter(({ window }) => isCold(window)).map(({ key }) => key));
  return windows.map(({ window, key }) => ({ window, key, habit: cold.has(key) ? 'steady' : 'house', seed: seedOf(`${String(screenId)} ${key}`) }));
};

export { placedWindows };
