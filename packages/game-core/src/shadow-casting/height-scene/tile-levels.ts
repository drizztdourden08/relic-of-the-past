/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import { DEEP_WATER_ATTRIBUTE, isCliffAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';

const tileLevels = (area: AreaPixels, levels: readonly GroundLevel[], waterLevel: number): (number | null)[] => {
  const out = Array.from(area.attributes, (attribute): number | null => {
    if (attribute === DEEP_WATER_ATTRIBUTE) return waterLevel;
    return isCliffAttribute(attribute) ? null : 0;
  });
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) out.fill(level, row * area.cols + from, row * area.cols + to + 1);
  }
  return out;
};

export { tileLevels };
