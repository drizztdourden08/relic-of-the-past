/* @layer bridge-wasm @kind logic */
import { JOINT, LOOK_SCALE } from './snow-depth.constants';
import { LOOK, SOIL, SORT } from './snow-land.constants';
import { slopeShade } from './slope-shade';
import type { SnowDraft } from './snow-land.type';
import { steadyLeans } from './steady-leans';
import { valueAt } from './value-at';

const isJoint = ({ width, height, light, soils, sorts }: SnowDraft, cell: number): boolean => {
  const x = cell % width, y = Math.floor(cell / width), { reach } = JOINT;
  if ((soils[cell] !== SOIL.paved && sorts[cell] !== SORT.leaves) || x < reach || y < reach || x >= width - reach || y >= height - reach) return false;
  let sum = 0;
  for (let down = -reach; down <= reach; down += 1) for (let across = -reach; across <= reach; across += 1) sum += valueAt(light, cell + down * width + across);
  return valueAt(light, cell) < sum / (reach * 2 + 1) ** 2 - JOINT.step;
};

const layLooks = (draft: SnowDraft): Uint8Array => {
  const look = new Uint8Array(draft.sorts.length * LOOK.channels), leans = steadyLeans(draft);
  for (let cell = 0; cell < draft.sorts.length; cell += 1) {
    const shade = Math.max(0, Math.min(LOOK_SCALE.most, LOOK_SCALE.middle + LOOK_SCALE.shade * slopeShade(draft, leans, cell)));
    look.set([valueAt(draft.soils, cell), isJoint(draft, cell) ? JOINT.full : 0, valueAt(draft.walls, cell) * LOOK_SCALE.wall, shade], cell * LOOK.channels);
  }
  return look;
};

export { layLooks };
