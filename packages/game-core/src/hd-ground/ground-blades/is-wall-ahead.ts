/* @layer bridge-wasm @kind logic */
import { isStandingAttribute, TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { ATTRIBUTE_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { SOLID_THINGS, TILE_LAYERS, WALL_AHEAD_PX } from './ground-blades.constants';
import type { Point, Trap } from './ground-blades.type';

const isSolid = (attribute: number): boolean => isStandingAttribute(attribute) || SOLID_THINGS.has(attribute);

const isWallAhead = ({ cols, rows, words, attributes }: AreaTiles, { at, size }: Pick<Trap, 'at' | 'size'>, way: Point): boolean => {
  const x = at[0] + size / 2 + Math.sign(way[0]) * (size / 2 + WALL_AHEAD_PX), y = at[1] + size / 2 + Math.sign(way[1]) * (size / 2 + WALL_AHEAD_PX);
  const cell = Math.floor(y / TILE_PX) * cols + Math.floor(x / TILE_PX);
  return Array.from({ length: TILE_LAYERS }, (_, layer) => words[layer * cols * rows + cell] ?? 0).some((word) => isSolid(attributes[word & ATTRIBUTE_MASK] ?? 0));
};

export { isWallAhead };
