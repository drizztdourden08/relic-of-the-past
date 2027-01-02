/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { rectHolds } from '../../shadow-casting/joined-land';
import type { WaterScene } from '../live-water/live-water.type';
import { advanceField } from './advance-field';
import type { WaterPlace } from '../water-ground';
import { STEPS_AT_ONCE } from './water-renderer.constants';
import type { WaterGl } from './water-renderer.type';

const isOverView = ({ ground: { cols, rows }, home: [left, top] }: WaterPlace, scene: WaterScene): boolean =>
  rectHolds({ left, top, right: left + cols * TILE_PX, bottom: top + rows * TILE_PX }, { left: scene.left, top: scene.top, right: scene.left + scene.mask.width, bottom: scene.top + scene.mask.height });

const joinedPlace = (water: WaterGl, place: WaterPlace, scene: WaterScene): WaterPlace => {
  const { ground } = place, { fields, joined } = water, { standing } = joined;
  if (fields.has(ground)) {
    joined.standing = place;
    return place;
  }
  const isCovered = standing !== null && fields.has(standing.ground) && isOverView(standing, scene);
  if (!advanceField(water, ground, isCovered ? STEPS_AT_ONCE : Infinity)) return standing ?? place;
  joined.standing = place;
  return place;
};

export { joinedPlace };
