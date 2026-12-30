/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { writeHang } from './write-hang';

const rasterSlab = (draft: SceneDraft, place: PartPlace): void => {
  const { part, x: left, y: top, covers } = place;
  const { gap = 0, rise } = part;
  const right = Math.min(draft.width, left + part.width), bottom = Math.min(draft.height, top + part.height);
  for (let y = Math.max(0, top); y < bottom; y += 1) {
    for (let x = Math.max(0, left); x < right; x += 1) {
      if (covers(x, y)) writeHang(draft, place, { x, y }, { from: gap, to: gap + rise });
    }
  }
};

export { rasterSlab };
