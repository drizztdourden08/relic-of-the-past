/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { rectHolds } from '../../shadow-casting/joined-land';
import type { WaterScene } from '../live-water/live-water.type';
import { fieldInSteps } from '../water-field';
import type { WaterPlace } from '../water-ground';
import { STEPS_AT_ONCE } from './water-renderer.constants';
import type { WaterGl } from './water-renderer.type';

const isOverView = ({ ground: { cols, rows }, home: [left, top] }: WaterPlace, scene: WaterScene): boolean =>
  rectHolds({ left, top, right: left + cols * TILE_PX, bottom: top + rows * TILE_PX }, { left: scene.left, top: scene.top, right: scene.left + scene.mask.width, bottom: scene.top + scene.mask.height });

const joinedPlace = ({ gl, bakes, fields, joined }: WaterGl, place: WaterPlace, scene: WaterScene): WaterPlace => {
  const { ground } = place, { standing } = joined;
  if (fields.has(ground)) {
    joined.standing = place;
    return place;
  }
  const isCovered = standing !== null && fields.has(standing.ground) && isOverView(standing, scene);
  if (joined.coming?.ground !== ground) {
    for (const step of joined.coming?.made.steps.slice(-1) ?? []) step();
    joined.coming = { ground, made: fieldInSteps(gl, bakes, ground), done: 0 };
  }
  const { made, done } = joined.coming, end = isCovered ? done + STEPS_AT_ONCE : made.steps.length;
  for (const step of made.steps.slice(done, end)) step();
  joined.coming.done = end;
  if (end < made.steps.length) return standing ?? place;
  fields.set(ground, made.field);
  Object.assign(joined, { coming: null, standing: place });
  return place;
};

export { joinedPlace };
