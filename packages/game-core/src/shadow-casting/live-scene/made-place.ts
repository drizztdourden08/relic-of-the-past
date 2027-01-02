/* @layer bridge-wasm @kind logic */
import type { LandBuilder, LandOrder } from '../../land-builder';
import { stillPictures } from '../../land-builder';
import { changedCells } from './changed-cells';
import { MOST_CHANGED } from './live-scene.constants';
import type { LivePlace } from './live-scene.type';

const madePlace = (builder: LandBuilder, order: LandOrder, isAnew: boolean): LivePlace | null => {
  const { area, project, tiles } = order, built = builder.of(order), pictures = stillPictures(tiles);
  if (built) return { beside: order.beside?.length ?? 0, area, project, words: tiles.words.slice(), pictures, scene: built.scene, aboveWater: built.aboveWater };
  const known = isAnew ? null : builder.before(order);
  return known && changedCells(known.words, tiles).length < MOST_CHANGED ? { area, project, pictures, ...known } : null;
};

export { madePlace };
