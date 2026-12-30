/* @layer bridge-wasm @kind logic */
import { holdsWater } from './holds-water';
import { EDGE_PER_WIDE, RIM_PX } from './puddles.constants';
import type { Land, Puddle } from './puddles.type';

const isWhole = (land: Land, { x, y, wide, flatness }: Puddle): boolean => {
  const across = wide + RIM_PX / EDGE_PER_WIDE, down = across * flatness, [left, top] = land.standing.home;
  for (let row = Math.floor(y - down); row <= y + down; row += 1) {
    const share = Math.min(1, Math.abs(row + 0.5 - y) / down), half = across * Math.sqrt(1 - share * share);
    for (let col = Math.floor(x - half); col <= x + half; col += 1) if (!holdsWater(land, col - left, row - top)) return false;
  }
  return true;
};

export { isWhole };
