/* @layer bridge-wasm @kind logic */
import { REACH_ROWS, WALL_REACH, WALL_ROWS } from './height-scene.constants';
import type { PartColumn, PartPlace, SceneDraft } from './height-scene.type';
import { partColumns } from './part-columns';
import { steppedPoint } from './stepped-point';
import { writePlan } from './write-plan';
import { writeSurface } from './write-surface';

const rasterStepped = (draft: SceneDraft, place: PartPlace): void => {
  const { tiers = [] } = place.part;
  const drawColumn = ({ x, top, bottom }: PartColumn): void => {
    let last = top - 1, highest = 0;
    for (let y = top; y <= bottom; y += 1) {
      const { height, normalX, normalY } = steppedPoint(place, tiers, x, y);
      const footing = Math.min(bottom, Math.round(y + height));
      writeSurface(draft, place, { x, y, rise: footing - y, footing, normalX, normalY });
      for (let row = Math.min(footing, last + 1); row <= footing; row += 1) writePlan(draft, place, { x, y: row }, height);
      last = Math.max(last, footing);
      highest = Math.max(highest, height);
    }
    for (let row = Math.max(top, bottom - WALL_ROWS + 1); row <= bottom; row += 1) writePlan(draft, place, { x, y: row }, highest);
    for (let row = bottom + 1; row <= bottom + REACH_ROWS; row += 1) writePlan(draft, place, { x, y: row }, highest * WALL_REACH);
  };
  for (const column of partColumns(place)) drawColumn(column);
};

export { rasterStepped };
