/* @layer bridge-wasm @kind logic */
import { FULLEST_ROUND, GROUNDED_RISE } from './height-scene.constants';
import type { PartColumn, PartPlace, SceneDraft } from './height-scene.type';
import { partColumns } from './part-columns';
import { writePlan } from './write-plan';
import { writeSurface } from './write-surface';

const rasterGrounded = (draft: SceneDraft, place: PartPlace): void => {
  const { part, x: left } = place;
  const wide = part.width / 2, tall = part.height / 2, top = (part.front + part.rise) * GROUNDED_RISE;
  const up = Math.min(tall * FULLEST_ROUND, ((Math.sqrt(1 + (4 * top) / tall) - 1) * tall) / 2);
  const deep = Math.sqrt(tall * tall - up * up), tilt = Math.atan2(up, deep);

  const drawColumn = ({ x, top: first, bottom }: PartColumn): void => {
    const half = (bottom - first + 1) / 2, chord = Math.min(1, half / tall);
    const middle = (up * up * chord) / tall, reach = (deep * deep * chord) / tall, centerY = bottom + 1 - reach;
    for (let y = first; y <= bottom; y += 1) {
      const turn = Math.acos((y + 0.5 - first - half) / half) - tilt;
      const south = chord * Math.cos(turn), rise = Math.max(0, middle + up * chord * Math.sin(turn));
      writeSurface(draft, place, { x, y, rise, footing: y + rise, normalX: (x + 0.5 - left - wide) / wide, normalY: south });
    }
    for (let y = Math.ceil(centerY - deep * chord); y <= bottom; y += 1) {
      const along = (y - centerY) / deep;
      writePlan(draft, place, { x, y }, middle + up * Math.sqrt(Math.max(0, chord * chord - along * along)));
    }
  };

  for (const column of partColumns(place)) drawColumn(column);
};

export { rasterGrounded };
