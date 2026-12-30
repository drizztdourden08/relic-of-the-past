/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import { DEEP_WATER_ATTRIBUTE, isCliffAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { SKY_LEVEL } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';
import { levelShallows } from './level-shallows';

const handLevels = (area: AreaPixels, levels: readonly GroundLevel[], waterLevel: number): LevelCell[] => {
  const out = Array.from(area.attributes, (attribute): LevelCell => {
    if (attribute === DEEP_WATER_ATTRIBUTE) return waterLevel;
    return isCliffAttribute(attribute) ? 'cliff' : 0;
  });
  for (const { level, runs } of levels) {
    for (const [row, from, to] of runs) out.fill(level === 'sky' ? SKY_LEVEL : level, row * area.cols + from, row * area.cols + to + 1);
  }
  levelShallows(out, area);
  return out;
};

export { handLevels };
