/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK, TILE_PX } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { isFalling } from './is-falling';
import { jetLanding } from './jet-landing';
import { TILE_NATURE } from './water-ground.constants';
import type { FallFoot, FallGround } from './water-ground.type';

const fallFeet = ({ words, natures, cols, depths }: FallGround): FallFoot[] => {
  const natureAt = (at: number): number | undefined => natures[(words[at] ?? 0) & TILE_NUMBER_MASK];
  const isPool = (at: number): boolean => (depths[at + cols] ?? 0) > 0 || (depths[at + cols * 2] ?? 0) > 0;
  const feet: FallFoot[] = [];
  for (const at of words.keys()) {
    if (!isFalling(natureAt(at)) || isFalling(natureAt(at + cols)) || !isPool(at)) continue;
    const left = (at % cols) * TILE_PX, y = (Math.floor(at / cols) + 1) * TILE_PX, last = feet.at(-1);
    if (last?.y === y && last.right === left) last.right = left + TILE_PX;
    else feet.push({ left, right: left + TILE_PX, y, isJet: natureAt(at) === TILE_NATURE.jet });
  }
  return feet.map((foot) => (foot.isJet ? { ...foot, y: jetLanding(foot, { cols, depths }) } : foot));
};

export { fallFeet };
