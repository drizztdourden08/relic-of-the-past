/* @layer bridge-wasm @kind logic */
import { everyPixel } from './every-pixel';
import { holdsWater } from './holds-water';
import { EDGE_PER_WIDE, LEAST_WIDE, RIM_PX, SIZES } from './puddles.constants';
import type { Cover, Land, Puddle } from './puddles.type';

const sizeThatFits = (land: Land, puddle: Puddle, cover: Cover): number => {
  const [left, top] = land.standing.home, across = puddle.wide + RIM_PX / EDGE_PER_WIDE;
  const isWhole = (scale: number): boolean => everyPixel(puddle, across * scale, (x, y) => holdsWater(land, x - left, y - top, cover));
  return SIZES.findIndex((scale) => (scale === 1 || puddle.wide * scale >= LEAST_WIDE) && isWhole(scale)) + 1;
};

export { sizeThatFits };
