/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { partColumns } from './part-columns';
import { steppedPoint } from './stepped-point';
import { writePlan } from './write-plan';
import { writeSurface } from './write-surface';

const rasterStepped = (draft: SceneDraft, place: PartPlace): void => {
  const { tiers = [] } = place.part;
  for (const { x, top, bottom } of partColumns(place)) {
    let last = top - 1;
    for (let y = top; y <= bottom; y += 1) {
      const { height, normalX, normalY } = steppedPoint(place, tiers, x, y);
      const footing = Math.min(bottom, Math.round(y + height));
      writeSurface(draft, place, { x, y, rise: footing - y, footing, normalX, normalY });
      for (let row = Math.min(footing, last + 1); row <= footing; row += 1) writePlan(draft, place, { x, y: row }, height);
      last = Math.max(last, footing);
    }
  }
};

export { rasterStepped };
