/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { PlacedWindow, SceneWindows, SheetSpot, WindowPatch } from './windows.type';
import { ringSum } from './ring-sum';
import { windowSheet } from './window-sheet';
import { CORE_RINGS, HALO_RINGS, HOT, SHEET_CHANNELS, SPREAD_PX } from './windows.constants';

const writeSheet = (data: Uint8Array, width: number, { sheet, left, top, hot }: SheetSpot): void => {
  for (let y = 0; y < sheet.height; y += 1) {
    for (let x = 0; x < sheet.width; x += 1) {
      const from = (y * sheet.width + x) * SHEET_CHANNELS, to = ((top + y) * width + left + x) * SHEET_CHANNELS;
      const own = Math.min(1, sheet.values[from + SHEET_CHANNELS - 1] ?? 0), white = hot * own * own;
      for (let channel = 0; channel < SHEET_CHANNELS; channel += 1) data[to + channel] = Math.min(255, ((sheet.values[from + channel] ?? 0) + white) * 255);
    }
  }
};

const sceneWindows = (placed: readonly PlacedWindow[], area: AreaPixels): SceneWindows | null => {
  if (placed.length === 0) return null;
  const sheets = placed.map(({ window }) => windowSheet(window, area));
  const width = Math.max(...sheets.map((sheet) => sheet.width)) * 2, height = sheets.reduce((sum, sheet) => sum + sheet.height, 0);
  const data = new Uint8Array(width * height * SHEET_CHANNELS), patches: WindowPatch[] = [];
  let row = 0;
  for (const [at, { window, habit, seed }] of placed.entries()) {
    const sheet = sheets[at];
    if (!sheet) continue;
    const warmth = Math.max(0, ...window.drawing.glow.filter(({ color }) => color === 'warm').map(({ strength }) => strength));
    writeSheet(data, width, { sheet: ringSum(sheet, CORE_RINGS), left: 0, top: row, hot: HOT * warmth });
    writeSheet(data, width, { sheet: ringSum(sheet, HALO_RINGS), left: width / 2, top: row, hot: 0 });
    patches.push({ habit, seed, x: window.left - SPREAD_PX, y: window.top - SPREAD_PX, width: sheet.width, height: sheet.height, row });
    row += sheet.height;
  }
  return { width, height, data, patches };
};

export { sceneWindows };
