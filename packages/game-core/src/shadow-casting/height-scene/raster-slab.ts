/* @layer bridge-wasm @kind logic */
import { RIM_BELOW } from './height-scene.constants';
import type { PartPlace, SceneDraft } from './height-scene.type';
import { writeHang } from './write-hang';

const rasterSlab = (draft: SceneDraft, place: PartPlace): void => {
  const { part, x: left, y: top, covers } = place;
  const { gap = 0, rise, width, height, outline } = part, rim = outline === 'box' ? 1 : 0, to = gap + rise;
  const isInside = (x: number, y: number): boolean => x >= left && y >= top && x < left + width && y < top + height;
  for (let y = Math.max(0, top - rim); y < Math.min(draft.height, top + height + rim); y += 1) {
    for (let x = Math.max(0, left - rim); x < Math.min(draft.width, left + width + rim); x += 1) {
      if (!isInside(x, y)) writeHang(draft, place, { x, y }, { from: to - RIM_BELOW, to: to - RIM_BELOW });
      else if (covers(x, y)) writeHang(draft, place, { x, y }, { from: gap, to });
    }
  }
};

export { rasterSlab };
