/* @layer bridge-wasm @kind logic */
import type { SceneWindows } from '../../shadow-casting/windows';
import { NEIGHBOURS, SORT, WINDOW_SEEN } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { valueAt } from './value-at';

const WINDOW_CHANNELS = 4;

const meltAt = ({ width, height, sorts, shares }: SnowDraft, x: number, y: number): void => {
  const cell = y * width + x;
  if (x < 0 || y < 0 || x >= width || y >= height || sorts[cell] !== SORT.raised) return;
  sorts[cell] = SORT.none;
  shares[cell] = 0;
};

const meltPatch = (draft: SnowDraft, { width, data }: SceneWindows, patch: SceneWindows['patches'][number]): void => {
  for (let at = 0; at < patch.width * patch.height; at += 1) {
    const col = at % patch.width, row = Math.floor(at / patch.width);
    if (valueAt(data, ((patch.row + row) * width + col) * WINDOW_CHANNELS + WINDOW_CHANNELS - 1) < WINDOW_SEEN) continue;
    const x = Math.round(patch.x) + col, y = Math.round(patch.y) + row;
    for (const [across, down] of [[0, 0] as const, ...NEIGHBOURS]) meltAt(draft, x + across, y + down);
  }
};

const meltWindows = (draft: SnowDraft): void => {
  const { panes } = draft.scene;
  if (!panes || draft.cover === 'ash') return;
  for (const patch of panes.patches) meltPatch(draft, panes, patch);
};

export { meltWindows };
