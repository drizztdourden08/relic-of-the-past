/* @layer bridge-wasm @kind logic */
import type { LightSpot, SceneWindows, SheetSpot, WindowPatch } from './windows.type';
import { ringSum } from './ring-sum';
import { SHEET_CHANNELS } from './windows.constants';

const writeSheet = (data: Uint8Array, width: number, { sheet, left, top, hot }: SheetSpot): void => {
  for (let y = 0; y < sheet.height; y += 1) {
    for (let x = 0; x < sheet.width; x += 1) {
      const from = (y * sheet.width + x) * SHEET_CHANNELS, to = ((top + y) * width + left + x) * SHEET_CHANNELS;
      const own = Math.min(1, sheet.values[from + SHEET_CHANNELS - 1] ?? 0), white = hot * own * own;
      for (let channel = 0; channel < SHEET_CHANNELS; channel += 1) data[to + channel] = Math.min(255, ((sheet.values[from + channel] ?? 0) + white) * 255);
    }
  }
};

const sceneWindows = (spots: readonly LightSpot[]): SceneWindows | null => {
  if (spots.length === 0) return null;
  const width = Math.max(...spots.map(({ sheet }) => sheet.width)) * 2, height = spots.reduce((sum, { sheet }) => sum + sheet.height, 0);
  const data = new Uint8Array(width * height * SHEET_CHANNELS), patches: WindowPatch[] = [];
  let row = 0;
  for (const { habit, seed, x, y, sheet, hot, core, halo } of spots) {
    writeSheet(data, width, { sheet: ringSum(sheet, core), left: 0, top: row, hot });
    writeSheet(data, width, { sheet: ringSum(sheet, halo), left: width / 2, top: row, hot: 0 });
    patches.push({ habit, seed, x, y, width: sheet.width, height: sheet.height, row });
    row += sheet.height;
  }
  return { width, height, data, patches };
};

export { sceneWindows };
