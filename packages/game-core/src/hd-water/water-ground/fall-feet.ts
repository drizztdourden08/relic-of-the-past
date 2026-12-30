/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK, TILE_PX } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { isFalling } from './has-falls';
import type { FallGround, WaterGround } from './water-ground.type';

const fallFeet = ({ words, natures, cols, depths }: FallGround): WaterGround['feet'] => {
  const natureAt = (at: number): number | undefined => natures[(words[at] ?? 0) & TILE_NUMBER_MASK];
  const isPool = (at: number): boolean => (depths[at + cols] ?? 0) > 0 || (depths[at + cols * 2] ?? 0) > 0;
  return [...words.keys()].filter((at) => isFalling(natureAt(at)) && !isFalling(natureAt(at + cols)) && isPool(at))
    .map((at) => [(at % cols + 0.5) * TILE_PX, (Math.floor(at / cols) + 1) * TILE_PX + 2] as const);
};

export { fallFeet };
