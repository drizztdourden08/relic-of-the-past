/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { FoundObject } from '../../shadow-casting/object-finding';
import { classOfObject } from '../season-land/class-of-object';
import { placeDice } from '../season-land/place-dice';
import { DICE_TURNS, LAND_CLASS } from '../season-land/season-land.constants';
import { BLOOM_SHARE, FOOT_ABOVE } from './leaf-land.constants';
import type { LeafTree } from './leaf-land.type';

const leafTrees = (objects: readonly FoundObject[], home: readonly [number, number], isDark: boolean): LeafTree[] => objects.flatMap(({ object, x, y }) => {
  const sort = classOfObject(object), isBig = sort === LAND_CLASS.crown;
  if (!isBig && sort !== LAND_CLASS.shrub) return [];
  const first = placeDice(x + home[0], y + home[1], DICE_TURNS.first), second = placeDice(x + home[0], y + home[1], DICE_TURNS.second), half = object.cols * TILE_PX / 2;
  return [{
    x: x + half, foot: y + object.rows * TILE_PX - (isBig ? FOOT_ABOVE.crown : FOOT_ABOVE.shrub), half, isBig, first, second,
    isBlooming: isBig && first < (isDark ? BLOOM_SHARE.dark : BLOOM_SHARE.light),
  }];
});

export { leafTrees };
