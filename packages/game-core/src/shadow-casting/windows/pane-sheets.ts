/* @layer bridge-wasm @kind logic */
import type { OutdoorWindow } from '@rotp/game-data';
import type { AreaPixels } from '../area-tiles';
import { ringSum } from './ring-sum';
import { windowSheet } from './window-sheet';
import { CORE_RINGS, HALO_RINGS } from './windows.constants';
import type { PaneSheets } from './windows.type';

const known = new WeakMap<OutdoorWindow['drawing'], Map<string, PaneSheets>>();

const madeOf = (window: OutdoorWindow, area: AreaPixels): PaneSheets => {
  const sheet = windowSheet(window, area);
  return { core: ringSum(sheet, CORE_RINGS), halo: ringSum(sheet, HALO_RINGS) };
};

const paneSheets = (window: OutdoorWindow, area: AreaPixels): PaneSheets => {
  if (window.drawing.glow.some(({ color }) => color === 'drawing')) return madeOf(window, area);
  const turn = `${String(window.isMirrored)} ${String(window.isFlipped)}`, sheets = known.get(window.drawing) ?? new Map<string, PaneSheets>();
  const made = sheets.get(turn) ?? madeOf(window, area);
  known.set(window.drawing, sheets.set(turn, made));
  return made;
};

export { paneSheets };
