/* @layer bridge-wasm @kind logic */
import { objectsWithRim } from '../../land-builder/rimmed-land';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { screenObjects } from '../../shadow-casting/height-scene';
import { drawnWork } from '../../shadow-casting/height-scene/drawn-work';
import { groundBase } from '../../shadow-casting/height-scene/ground-base';
import type { ScreenShadowData } from '../../shadow-casting-types';
import { DARK_WORLD_BIT } from '../season-land/season-land.constants';
import type { SeasonOrder } from '../season-land/season-land.type';
import { closeBorder } from './close-border';
import { createLeafDice } from './create-leaf-dice';
import { edgeDrifts } from './edge-drifts';
import { heapLeaves } from './heap-leaves';
import { MOST_LEAVES, SPOT_PARTS } from './leaf-land.constants';
import type { LeafLand, LeafSpot } from './leaf-land.type';
import { leafPlace } from './leaf-place';
import { leafTrees } from './leaf-trees';
import { ringLeaves } from './ring-leaves';
import { ringPetals } from './ring-petals';
import { spotFinder } from './spot-finder';
import { strayLeaves } from './stray-leaves';

const packed = (spots: readonly LeafSpot[]): Float32Array => {
  const share = Math.min(1, MOST_LEAVES / spots.length), kept = spots.filter((_, at) => Math.floor((at + 1) * share) > Math.floor(at * share));
  const out = new Float32Array(kept.length * SPOT_PARTS);
  kept.forEach((spot, at) => out.set(spot, at * SPOT_PARTS));
  return out;
};

const makeLeafLand = ({ area, tiles, project, beside }: SeasonOrder, pixels: AreaPixels, screen: ScreenShadowData): LeafLand => {
  const { width, height } = pixels, home = areaHome(area), isDark = (area & DARK_WORLD_BIT) !== 0;
  const objects = beside ? objectsWithRim({ area, tiles, project, beside }) : screenObjects(project, screen, pixels);
  const place = leafPlace(drawnWork(project, screen, pixels, [...objects]), groundBase(pixels, screen, project), pixels);
  if (beside) closeBorder(place, width, height);
  const land = { width, height, isDark, isJoined: beside !== undefined, ...place, trees: leafTrees(objects, home, isDark).filter(({ x, foot }) => !beside || (x >= 0 && x < width && foot >= 0 && foot < height)) };
  const scatter = { land, find: spotFinder(land), dice: createLeafDice(home[0], home[1]) };
  const leaves = land.trees.length === 0 ? [] : [
    ...land.trees.flatMap((tree) => heapLeaves(scatter, tree)), ...edgeDrifts(scatter), ...strayLeaves(scatter), ...land.trees.flatMap((tree) => ringLeaves(scatter, tree)),
  ];
  return { ...land, leaves: packed(leaves), petals: packed(land.trees.flatMap((tree) => ringPetals(scatter, tree))) };
};

export { makeLeafLand };
