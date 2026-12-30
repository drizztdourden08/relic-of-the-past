/* @layer bridge-wasm @kind logic */
import { outdoorWindowsOf } from '@rotp/game-data';
import type { OutdoorWindow } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import { ownerOf } from './owner-of';
import { ringSum } from './ring-sum';
import { seedOf } from './seed-of';
import { windowSheet } from './window-sheet';
import { CORE_RINGS, HALO_RINGS, HOT, SPREAD_PX } from './windows.constants';
import type { LightSpot } from './windows.type';

const isCold = ({ drawing }: OutdoorWindow): boolean => drawing.glow.some(({ color, strength }) => color !== 'warm' || strength < 1);

const warmthOf = ({ drawing }: OutdoorWindow): number => Math.max(0, ...drawing.glow.filter(({ color }) => color === 'warm').map(({ strength }) => strength));

const windowSpots = (screenId: number, objects: readonly FoundObject[], area: AreaPixels): LightSpot[] => {
  const windows = outdoorWindowsOf(screenId).map((window) => ({
    window, key: ownerOf(screenId, objects, { x: window.left + window.drawing.width / 2, y: window.top + window.drawing.height / 2 }),
  }));
  const cold = new Set(windows.filter(({ window }) => isCold(window)).map(({ key }) => key));
  return windows.map(({ window, key }): LightSpot => {
    const sheet = windowSheet(window, area);
    return {
      key, habit: cold.has(key) ? 'steady' : 'house', seed: seedOf(`${String(screenId)} ${key}`), x: window.left - SPREAD_PX, y: window.top - SPREAD_PX,
      core: ringSum(sheet, CORE_RINGS), halo: ringSum(sheet, HALO_RINGS), hot: HOT * warmthOf(window), hole: null, isDoor: false, isFire: window.drawing.glow.every(({ color }) => color === 'warm'), lamp: null,
    };
  });
};

export { windowSpots };
